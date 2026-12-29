from django.conf import settings
from django.db import models


class CodingProblem(models.Model):
    class Difficulty(models.TextChoices):
        EASY = "easy", "Easy"
        MEDIUM = "medium", "Medium"
        HARD = "hard", "Hard"

    class Category(models.TextChoices):
        BASICS = "basics", "Basic Programming"
        VARIABLES = "variables", "Variables"
        OPERATORS = "operators", "Operators"
        CONDITIONALS = "conditionals", "Conditional Statements"
        LOOPS = "loops", "Loops"
        ARRAYS = "arrays", "Arrays"
        STRINGS = "strings", "Strings"
        FUNCTIONS = "functions", "Functions"
        RECURSION = "recursion", "Recursion"
        OOP = "oop", "OOP"
        DATA_STRUCTURES = "data-structures", "Data Structures"
        ALGORITHMS = "algorithms", "Algorithms"
        SQL = "sql", "SQL"

    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    category = models.CharField(max_length=30, choices=Category.choices, default=Category.BASICS)
    difficulty = models.CharField(max_length=10, choices=Difficulty.choices, default=Difficulty.EASY)
    description = models.TextField()
    input_format = models.TextField(blank=True)
    output_format = models.TextField(blank=True)
    constraints = models.TextField(blank=True)
    sample_input = models.TextField(blank=True)
    sample_output = models.TextField(blank=True)
    explanation = models.TextField(blank=True)
    is_published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["difficulty", "title"]

    def __str__(self):
        return self.title


class TestCase(models.Model):
    problem = models.ForeignKey(CodingProblem, on_delete=models.CASCADE, related_name="test_cases")
    input_data = models.TextField(blank=True)
    expected_output = models.TextField()
    is_hidden = models.BooleanField(default=False, help_text="Hidden tests are never shown to students.")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.problem.title} test {self.order}"


class CodeSubmission(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        ACCEPTED = "accepted", "Accepted"
        WRONG_ANSWER = "wrong_answer", "Wrong answer"
        TIME_LIMIT = "time_limit", "Time limit exceeded"
        COMPILE_ERROR = "compile_error", "Compilation error"
        RUNTIME_ERROR = "runtime_error", "Runtime error"

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="submissions")
    problem = models.ForeignKey(CodingProblem, on_delete=models.CASCADE, related_name="submissions")
    language = models.CharField(max_length=20, default="python")
    source_code = models.TextField()
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    passed_count = models.PositiveIntegerField(default=0)
    total_count = models.PositiveIntegerField(default=0)
    execution_time_ms = models.PositiveIntegerField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [models.Index(fields=["user", "problem"])]

    def __str__(self):
        return f"{self.user} - {self.problem} - {self.status}"