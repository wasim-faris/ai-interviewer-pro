from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    pass

from django.db import models
import uuid

class InterviewSession(models.Model):
    # Difficulty choices
    DIFFICULTY_LEVELS = [
        ('beginner', 'Beginner'),
        ('intermediate', 'Intermediate'),
        ('expert', 'Expert'),
    ]

    # Domain choices
    DOMAINS = [
        ('django', 'Django Backend'),
        ('react', 'React Frontend'),
        ('sql', 'Database (SQL)'),
    ]

    session_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    domain = models.CharField(max_length=20, choices=DOMAINS)
    difficulty = models.CharField(max_length=20, choices=DIFFICULTY_LEVELS)
    duration_minutes = models.IntegerField()

    # Progress tracking
    is_active = models.BooleanField(default=True)
    score = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.domain} - {self.difficulty} ({self.session_id})"
