from rest_framework.views import APIView
from rest_framework import viewsets, permissions, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny # Permisos temporales

from core.models import Profile, Project, Certification, Message
from .serializers import (
    ProfileSerializer, ProjectSerializer,
    CertificationSerializer, MessageSerializer
)

class IsAdminOrReadOnly(permissions.BasePermission):
    """
        Permite lectura (GET, HEAD, OPTIONS) a todos
        pero escritura solo a usuatios staff (is_staff)
    """
    
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_staff)
    
class ProfileAPIView(APIView):
    
    permission_classes = [permissions.AllowAny]
    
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
        if not request.user.is_staff:
            return Response(
                {"detail": "Not authorized"},
                status=status.HTTP_403_FORBIDDEN
            )
    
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
    permission_classes = [AllowAny]
    #permission_classes = [IsAdminOrReadOnly]
    filter_backends = [filters.OrderingFilter]
    ordering_fileds = ['date_obtained', 'title']
    
    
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