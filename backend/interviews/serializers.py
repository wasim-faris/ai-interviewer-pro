from dataclasses import field
from pyexpat import model

from rest_framework import serializers
from .models import InterviewSession
class InterviweSessionSerializers(serializers.ModelSerializer):
    class meta:
        model = InterviewSession
        fields = "__all__"
