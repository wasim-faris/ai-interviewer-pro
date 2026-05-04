from django.http import HttpResponse

from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import InterviweSessionSerializers


@api_view(["POST"])
def start_interview(request):
    serializer = InterviweSessionSerializers(data = request.data)

    if serializer.is_valid():
        session = serializer.save()


        first_question = "Welcome! Let's start. What is a Django Middleware?"

        return Response({
            "session_id":session.session_id,
            "first_question": first_question
        })
    return Response(serializer.errors, status = 400)
