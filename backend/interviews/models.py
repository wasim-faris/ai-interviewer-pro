from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    pass

from django.db import models
import uuid

class InterviewSession(models.Model):

    DIFFICULTY_LEVELS = [
        ('beginner', 'Beginner'),
        ('intermediate', 'Intermediate'),
        ('expert', 'Expert'),
    ]


    DOMAINS = [
        ('python', 'Python'),
        ('javascript', 'JavaScript'),
        ('golang', 'Golang'),
        ('dotnet', '.NET (C#)'),
    ]

    session_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    domain = models.CharField(max_length=20, choices=DOMAINS)
    difficulty = models.CharField(max_length=20, choices=DIFFICULTY_LEVELS)
    duration_minutes = models.IntegerField()

    is_active = models.BooleanField(default=True)
    score = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.domain} - {self.difficulty} ({self.session_id})"


from django.db import models
import uuid

class Answer(models.Model):
    session = models.ForeignKey(
        'InterviewSession',
        on_delete=models.CASCADE,
        related_name='answers'
    )

    # Store the unique ID for each answer
    answer_id = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)

    question_text = models.TextField()  # The question Gemini asked
    user_response = models.TextField()  # What the user typed/said

    # AI Evaluation (We will use this in the next logic step)
    feedback = models.TextField(null=True, blank=True)
    is_correct = models.BooleanField(default=False)
    score = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Answer for Session {self.session.session_id} - {self.created_at}"
