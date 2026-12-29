from django.utils import timezone
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from courses.models import Bookmark, Lesson, LessonProgress


class StudentDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        progress = LessonProgress.objects.filter(user=user).select_related("lesson__course")

        completed = progress.count()
        total = Lesson.objects.filter(is_published=True, course__is_published=True).count()
        enrolled = progress.values("lesson__course").distinct().count()
        overall = min(100, round(completed / total * 100)) if total else 0

        last = progress.order_by("-completed_at").first()
        continue_learning = None
        if last:
            continue_learning = {
                "course_slug": last.lesson.course.slug,
                "course_title": last.lesson.course.title,
                "lesson_slug": last.lesson.slug,
                "lesson_title": last.lesson.title,
            }

        return Response(
            {
                "user": {
                    "name": user.get_full_name() or user.email,
                    "email": user.email,
                },
                "stats": {
                    "enrolled_courses": enrolled,
                    "completed_lessons": completed,
                    "problems_solved": 0,
                    "current_streak": 0,
                    "overall_progress": overall,
                },
                "continue_learning": continue_learning,
                "bookmark_count": Bookmark.objects.filter(user=user).count(),
                "server_time": timezone.now().isoformat(),
            }
        )