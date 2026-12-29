import requests
from django.shortcuts import get_object_or_404
from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from .judge import LANGUAGE_IDS, map_status, normalize, run_once
from .models import CodeSubmission, CodingProblem


class ProblemListView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        problems = CodingProblem.objects.filter(is_published=True)
        category = request.query_params.get("category")
        difficulty = request.query_params.get("difficulty")
        if category:
            problems = problems.filter(category=category)
        if difficulty:
            problems = problems.filter(difficulty=difficulty)
        return Response(
            [
                {"title": p.title, "slug": p.slug, "category": p.category, "difficulty": p.difficulty}
                for p in problems
            ]
        )


class ProblemDetailView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, slug):
        problem = get_object_or_404(CodingProblem, slug=slug, is_published=True)
        visible_tests = problem.test_cases.filter(is_hidden=False)
        return Response(
            {
                "title": problem.title,
                "slug": problem.slug,
                "category": problem.category,
                "difficulty": problem.difficulty,
                "description": problem.description,
                "input_format": problem.input_format,
                "output_format": problem.output_format,
                "constraints": problem.constraints,
                "sample_input": problem.sample_input,
                "sample_output": problem.sample_output,
                "explanation": problem.explanation,
                "visible_tests": [
                    {"input": t.input_data, "expected_output": t.expected_output} for t in visible_tests
                ],
                "total_tests": problem.test_cases.count(),
            }
        )


class SubmitSolutionView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, slug):
        problem = get_object_or_404(CodingProblem, slug=slug, is_published=True)
        language = request.data.get("language", "python")
        source_code = request.data.get("source_code", "")

        if language not in LANGUAGE_IDS:
            return Response({"detail": "This language is not supported yet."}, status=400)
        if not source_code.strip():
            return Response({"detail": "Write some code before submitting."}, status=400)

        tests = list(problem.test_cases.all())
        if not tests:
            return Response({"detail": "This problem has no test cases yet."}, status=400)

        submission = CodeSubmission.objects.create(
            user=request.user,
            problem=problem,
            language=language,
            source_code=source_code,
            total_count=len(tests),
        )

        results = []
        passed = 0
        final_status = "accepted"
        slowest_ms = 0

        for number, test in enumerate(tests, start=1):
            try:
                data = run_once(source_code, language, test.input_data)
            except requests.RequestException:
                submission.delete()
                return Response(
                    {"detail": "The code runner is unavailable. Try again shortly."}, status=503
                )

            outcome = map_status(data.get("status", {}).get("id", 13))
            actual = data.get("stdout") or ""
            slowest_ms = max(slowest_ms, int(float(data.get("time") or 0) * 1000))

            if outcome == "accepted" and normalize(actual) != normalize(test.expected_output):
                outcome = "wrong_answer"

            if outcome == "accepted":
                passed += 1

            if test.is_hidden:
                # Hidden tests reveal only pass or fail, never their input or output.
                results.append({"test": number, "hidden": True, "status": outcome})
            else:
                results.append(
                    {
                        "test": number,
                        "hidden": False,
                        "input": test.input_data,
                        "expected": test.expected_output,
                        "actual": actual,
                        "error": data.get("compile_output") or data.get("stderr") or "",
                        "status": outcome,
                    }
                )

            if outcome != "accepted":
                final_status = outcome
                break

        submission.status = final_status
        submission.passed_count = passed
        submission.execution_time_ms = slowest_ms
        submission.save()

        return Response(
            {
                "status": final_status,
                "passed": passed,
                "total": len(tests),
                "execution_time_ms": slowest_ms,
                "results": results,
            }
        )


class SubmissionHistoryView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        submissions = CodeSubmission.objects.filter(user=request.user).select_related("problem")[:50]
        return Response(
            [
                {
                    "id": s.id,
                    "problem": s.problem.slug,
                    "problem_title": s.problem.title,
                    "language": s.language,
                    "status": s.status,
                    "passed": s.passed_count,
                    "total": s.total_count,
                    "created_at": s.created_at.isoformat(),
                }
                for s in submissions
            ]
        )