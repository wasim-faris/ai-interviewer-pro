from dataclasses import field
from pyexpat import model

from rest_framework import serializers
from .models import InterviewSession
from .models import Answer
class InterviweSessionSerializers(serializers.ModelSerializer):
    class Meta:
        model = InterviewSession
        fields = "__all__"

class AnswerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Answer
        fields = ['session', "question_text", 'user_response']
