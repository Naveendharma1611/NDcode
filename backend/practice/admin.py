from django.contrib import admin

from .models import CodeSubmission, CodingProblem, TestCase


class TestCaseInline(admin.TabularInline):
    model = TestCase
    extra = 2


@admin.register(CodingProblem)
class CodingProblemAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "difficulty", "is_published")
    list_filter = ("category", "difficulty", "is_published")
    search_fields = ("title",)
    prepopulated_fields = {"slug": ("title",)}
    inlines = [TestCaseInline]


@admin.register(CodeSubmission)
class CodeSubmissionAdmin(admin.ModelAdmin):
    list_display = ("user", "problem", "language", "status", "passed_count", "total_count", "created_at")
    list_filter = ("status", "language")