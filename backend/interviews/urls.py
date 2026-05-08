from django.urls import path
from . import views
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView
)

urlpatterns = [
    path('api/token/', TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path('api/token/refresh/', TokenRefreshView.as_view(), name="token_refresh"),
    path('api/start-interview/', views.start_interview, name='start-interview'),
    path('api/submit-answer/', views.submit_answer , name='submit_answer'),
    path("api/voice-interview/",views. voice_interview_view, name='voice-interview')
]
