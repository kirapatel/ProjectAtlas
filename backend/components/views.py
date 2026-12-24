import ollama
import re
from django.db.models import Q
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend
from .permissions import IsDesignSystemAdminOrReadOnly
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from .models import Component, DesignToken
from .serializers import ComponentSerializer, DesignTokenSerializer


class ComponentViewSet(viewsets.ModelViewSet):
    permission_classes = [IsDesignSystemAdminOrReadOnly]
    queryset = Component.objects.all()
    serializer_class = ComponentSerializer

    filter_backends = [
        DjangoFilterBackend,
        filters.SearchFilter,
        filters.OrderingFilter,
    ]

    filterset_fields = ['category', 'status']
    search_fields = ['name', 'description', 'owner']
    ordering_fields = ['name', 'created_at', 'updated_at']

    def get_queryset(self):
        user = self.request.user

        if user.is_authenticated and (
                user.is_superuser
                or user.groups.filter(
            name='Design System Admin'
        ).exists()
        ):
            return Component.objects.all()

        return Component.objects.filter(status='Published')

class DesignTokenViewSet(viewsets.ModelViewSet):
    queryset = DesignToken.objects.all()
    serializer_class = DesignTokenSerializer
    permission_classes = [IsDesignSystemAdminOrReadOnly]

    filter_backends = [
            DjangoFilterBackend,
            filters.SearchFilter,
            filters.OrderingFilter,
        ]

    filterset_fields = ['category']
    search_fields = ['name', 'value', 'description']
    ordering_fields = ['name', 'created_at']





class AtlasAssistantView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        question = request.data.get('question', '').strip()

        if not question:
            return Response(
                {'error': 'Please enter a question.'},
                status=400
            )

        # Extract meaningful search words from the question
        stop_words = {
            'how', 'should', 'i', 'use', 'the', 'a', 'an',
            'what', 'is', 'are', 'can', 'do', 'does',
            'explain', 'tell', 'me', 'about', 'please',
            'in', 'of', 'for', 'to', 'with', 'my'
        }

        keywords = [
            word for word in re.findall(r'\w+', question.lower())
            if word not in stop_words
        ]

        component_query = Q()
        token_query = Q()

        for word in keywords:
            component_query |= (
                    Q(name__icontains=word) |
                    Q(description__icontains=word) |
                    Q(usage_guidelines__icontains=word) |
                    Q(accessibility_guidelines__icontains=word) |
                    Q(code_example__icontains=word)
            )

            token_query |= (
                    Q(name__icontains=word) |
                    Q(category__icontains=word) |
                    Q(value__icontains=word) |
                    Q(description__icontains=word)
            )

        components = Component.objects.filter(
            status='Published'
        ).filter(component_query).distinct()[:5]

        tokens = DesignToken.objects.filter(
            token_query
        ).distinct()[:5]

        knowledge = {
            'components': [
                {
                    'name': item.name,
                    'category': item.category,
                    'description': item.description,
                    'usage_guidelines': item.usage_guidelines,
                    'code_example': item.code_example,
                    'accessibility_guidelines':
                        item.accessibility_guidelines,
                }
                for item in components
            ],
            'design_tokens': [
                {
                    'name': item.name,
                    'category': item.category,
                    'value': item.value,
                    'description': item.description,
                }
                for item in tokens
            ],
        }

        prompt = f"""
        You are Atlas Assistant, an enterprise design system expert.

        Answer the user's question using ONLY the design system
        information provided below.

        If the information does not contain the answer,
        clearly say that the information is not available
        in the current design system.

        DESIGN SYSTEM KNOWLEDGE:
        {knowledge}

        USER QUESTION:
        {question}
        """

        try:
            response = ollama.chat(
                model='qwen3:1.7b',
                messages=[
                    {
                        'role': 'user',
                        'content': prompt
                    }
                ]
            )

            answer = response['message']['content']

        except Exception as e:
            return Response(
                {
                    'error': 'AI service unavailable.',
                    'details': str(e)
                },
                status=503
            )

        return Response({
            'question': question,
            'answer': answer,
            'sources': knowledge,
        })

@ensure_csrf_cookie
def get_csrf_token(request):
    return JsonResponse({'detail': 'CSRF cookie set'})
