import os
from django.db.models import Avg
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser
from rest_framework.response import Response
from groq import Groq
from dotenv import load_dotenv

from .models import Answer, InterviewSession
from .serializers import InterviweSessionSerializers, AnswerSerializer
from .ai_utils import generate_first_question, get_next_interview_question, calculate_answer_score
load_dotenv()



client = Groq(api_key =os.getenv("GROK_API_KEY"))

@api_view(["POST"])
def start_interview(request):
    serializer = InterviweSessionSerializers(data = request.data)

    if serializer.is_valid():
        session = serializer.save()

        ai_question = generate_first_question(session.domain, session.difficulty)


        return Response({
            "session_id":session.session_id,
            "first_question": ai_question,
            "status":"success"
        })

    return Response(serializer.errors, status = 400)

@api_view(["POST"])
def submit_answer(request):
    serializer = AnswerSerializer(data=request.data)

    if serializer.is_valid():
        session = serializer.validated_data['session']
        
        # Check if session exists
        if not InterviewSession.objects.filter(session_id=session.session_id).exists():
            return Response({"error": "Session not found"}, status=404)

        # Check for duplicates
        if Answer.objects.filter(session=session, question_text=serializer.validated_data['question_text']).exists():
            return Response({"error": "Duplicate submission"}, status=400)

        answer_obj = serializer.save()
        score_data = calculate_answer_score(answer_obj.question_text, answer_obj.user_response)
        
        answer_obj.score = score_data.get('total_score', 0)
        answer_obj.feedback = score_data.get('explanation', "No feedback")
        answer_obj.save()

        # Progression logic
        answer_count = Answer.objects.filter(session=session).count()
        question_number = answer_count + 1
        current_stage = ((answer_count) // 5) + 1
        
        if answer_count >= 15:
            return Response({
                "status": "completed",
                "score_received": answer_obj.score,
                "feedback": answer_obj.feedback,
                "next_question": None
            }, status=200)

        next_q = get_next_interview_question(answer_obj.question_text, answer_obj.user_response, session.difficulty)
        
        return Response({
            "status": "ongoing",
            "next_question": next_q,
            "score_received": answer_obj.score,
            "feedback": answer_obj.feedback,
            "question_number": question_number,
            "current_stage": current_stage
        }, status=201)

    return Response(serializer.errors, status=400)

@api_view(["POST"])
@parser_classes([MultiPartParser])
def voice_interview_view(request):
    audio_file = request.FILES.get("audio")
    session_id = request.data.get("session")
    question_text = request.data.get("question")
    
    try:
        session = InterviewSession.objects.get(session_id=session_id)
    except InterviewSession.DoesNotExist:
        return Response({"error": "Session not found"}, status=404)

    # Transcription
    transcription = client.audio.transcriptions.create(
        file=("interview.webm", audio_file.read()),
        model="whisper-large-v3",
        response_format="json"
    )
    user_text = transcription.text

    # Evaluation
    evaluation = calculate_answer_score(question_text, user_text)
    score = evaluation.get('total_score', 0)
    feedback = evaluation.get('explanation', "No feedback")

    # Save to DB
    answer_obj = Answer.objects.create(
        session=session,
        question_text=question_text,
        user_response=user_text,
        score=score,
        feedback=feedback
    )

    # Progression logic
    answer_count = Answer.objects.filter(session=session).count()
    question_number = answer_count + 1
    current_stage = ((answer_count) // 5) + 1

    if answer_count >= 15:
        return Response({
            "status": "completed",
            "transcription": user_text,
            "evaluation": evaluation,
            "next_question": None
        }, status=200)

    next_q = get_next_interview_question(question_text, user_text, session.difficulty)

    return Response({
        "status": "ongoing",
        "transcription": user_text,
        "evaluation": evaluation,
        "next_question": next_q,
        "question_number": question_number,
        "current_stage": current_stage
    })
