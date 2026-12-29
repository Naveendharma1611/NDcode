from django.http import Http404
from django.shortcuts import get_object_or_404
from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Course, Lesson, LessonProgress

from .models import Bookmark, Course, Lesson, LessonProgress
def course_summary(course):
    return {
        "title": course.title,
        "slug": course.slug,
        "description": course.description,
        "difficulty": course.difficulty,
        "language": course.language.name,
    }


def completed_lesson_ids(user, course):
    if not user.is_authenticated:
        return set()
    return set(
        LessonProgress.objects.filter(user=user, lesson__course=course).values_list("lesson_id", flat=True)
    )


class CourseListView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        courses = Course.objects.filter(is_published=True).select_related("language")
        return Response([course_summary(c) for c in courses])


class CourseDetailView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, slug):
        course = get_object_or_404(Course.objects.select_related("language"), slug=slug, is_published=True)
        done = completed_lesson_ids(request.user, course)
        data = course_summary(course)
        data["lessons"] = [
            {"title": l.title, "slug": l.slug, "order": l.order, "completed": l.id in done}
            for l in course.lessons.filter(is_published=True)
        ]
        return Response(data)


class LessonDetailView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, slug, lesson_slug):
        course = get_object_or_404(Course, slug=slug, is_published=True)
        lessons = list(course.lessons.filter(is_published=True))
        index = next((i for i, l in enumerate(lessons) if l.slug == lesson_slug), None)
        if index is None:
            raise Http404("Lesson not found.")
        lesson = lessons[index]
        done = completed_lesson_ids(request.user, course)
        bookmarked = request.user.is_authenticated and Bookmark.objects.filter(user=request.user, lesson=lesson).exists()
        return Response(
            {
                "course": course.slug,
                "course_title": course.title,
                "title": lesson.title,
                "slug": lesson.slug,
                "content": lesson.content,
                "completed": lesson.id in done,
                "previous": lessons[index - 1].slug if index > 0 else None,
                "next": lessons[index + 1].slug if index < len(lessons) - 1 else None,
                "bookmarked": bookmarked,
            }
        )


class CompleteLessonView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, slug, lesson_slug):
        lesson = get_object_or_404(
            Lesson,
            slug=lesson_slug,
            course__slug=slug,
            is_published=True,
            course__is_published=True,
        )
        LessonProgress.objects.get_or_create(user=request.user, lesson=lesson)
        return Response({"completed": True}, status=status.HTTP_200_OK)


class ToggleBookmarkView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, slug, lesson_slug):
        lesson = get_object_or_404(
            Lesson,
            slug=lesson_slug,
            course__slug=slug,
            is_published=True,
            course__is_published=True,
        )
        bookmark, created = Bookmark.objects.get_or_create(user=request.user, lesson=lesson)
        if not created:
            bookmark.delete()
        return Response({"bookmarked": created})