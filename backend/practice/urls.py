from django.urls import path

from .views import ProblemDetailView, ProblemListView, SubmissionHistoryView

urlpatterns = [
    path("", ProblemListView.as_view(), name="problem-list"),
    path("submissions/history/", SubmissionHistoryView.as_view(), name="submission-history"),
    path("<slug:slug>/", ProblemDetailView.as_view(), name="problem-detail"),
]