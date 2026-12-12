
from rest_framework import viewsets, permissions, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.throttling import ScopedRateThrottle

from core.models import Certification, Message, Profile, Project

from .permissions import IsAdminOrReadOnly

from .serializers import (
    CertificationSerializer,
    MessageSerializer,
    ProfileSerializer, 
    ProjectSerializer,
     
)


    
class ProfileAPIView(APIView):
    
    permission_classes = [IsAdminOrReadOnly]
    
    def get(self, request):
        profile = Profile.objects.first()
        if not profile:
            return Response(
                {"detail": "Profile not found"},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = ProfileSerializer(profile, context={'request': request})
        return Response(serializer.data)
    
    def put(self, request):
        profile = Profile.objects.first()

        if not profile:
            serializer = ProfileSerializer(data=request.data, context={'request': request})
        else:
            serializer = ProfileSerializer(profile, data=request.data, context={'request': request})
        
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'description']
    ordering_fields = ['created_at', 'title']
    
    
class CertificationViewSet(viewsets.ModelViewSet):
    queryset = Certification.objects.all()
    serializer_class = CertificationSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ['date_obtained', 'title']
    
    
class MessageViewSet(viewsets.ModelViewSet):
    queryset = Message.objects.all()
    serializer_class = MessageSerializer
    
    # Definición de función que permite crear mensajes sin autenticación (Para formulario de contacto)
    # Solo el administrador puede ver/modificar/eliminar
    
    def get_permissions(self):
        if self.action in ['create']:
            return [permissions.AllowAny()]
        
        # Lectura Lista/detalle y cambios solo para los administradores
        return [permissions.IsAdminUser()]

    def get_throttles(self):
        if self.action == 'create':
            self.throttle_scope = 'contact'
            return [ScopedRateThrottle()]
        return []