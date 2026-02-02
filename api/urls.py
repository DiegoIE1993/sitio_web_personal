from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProfileAPIView, ProjectViewSet, CertificationViewSet, MessageViewSet

router = DefaultRouter()


router.register(r'projects', ProjectViewSet, basename='project')
router.register(r'certifications',CertificationViewSet, basename='certification')
router.register(r'messages', MessageViewSet, basename = 'message' )


urlpatterns = [
    path('profile/', ProfileAPIView.as_view(), name='profile'),
    path('', include(router.urls)),
]