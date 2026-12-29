from django.urls import path

from .views import CompleteLessonView, CourseDetailView, CourseListView, LessonDetailView, ToggleBookmarkView
urlpatterns = [
    path("", CourseListView.as_view(), name="course-list"),
    path("<slug:slug>/", CourseDetailView.as_view(), name="course-detail"),
    path("<slug:slug>/lessons/<slug:lesson_slug>/", LessonDetailView.as_view(), name="lesson-detail"),
    path("<slug:slug>/lessons/<slug:lesson_slug>/complete/", CompleteLessonView.as_view(), name="lesson-complete"),
path("<slug:slug>/lessons/<slug:lesson_slug>/bookmark/", ToggleBookmarkView.as_view(), name="lesson-bookmark"),

]