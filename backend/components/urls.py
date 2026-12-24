from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import (ComponentViewSet,DesignTokenViewSet,AtlasAssistantView,get_csrf_token)

router = DefaultRouter()
router.register(r'components', ComponentViewSet, basename='component')
router.register(r'design-tokens',DesignTokenViewSet,basename='design-token')

urlpatterns = [
    path('assistant/', AtlasAssistantView.as_view()),
    path('csrf/', get_csrf_token),
]

urlpatterns += router.urls
