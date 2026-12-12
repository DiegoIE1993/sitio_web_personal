from rest_framework import serializers
from core.models import Profile, Project, Certification, Message

# Creación de serializer de los diferentes modelos de nuestro proyecto

class ProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = Profile
        fields = [
            'id','full_name','role','biography', 'profile_image',
            'resume','github', 'linkedin', 'email'
        ]
        read_only_fields = ['id']
        
        
class ProjectSerializer(serializers.ModelSerializer):
    # image será la URL pública
    image = serializers.ImageField(required=False, allow_null= True)
    class Meta:
        model = Project
        fields = [
            'id', 'title','description', 'image', 'link','created_at'
        ]
        read_only_fields = ['id', 'created_at']
        

class CertificationSerializer(serializers.ModelSerializer):
           
    class Meta:
        model = Certification
        fields = [
            'id', 'title', 'institution', 'date_obtained', 'certificate_file', 'credential_url'
        ]
        read_only_fields = ['id']

        
class MessageSerializer(serializers.ModelSerializer):
    content = serializers.CharField(max_length=2000)
    class Meta:
        model = Message
        fields = [
            'id', 'name', 'email', 'content', 'created_at', 'is_read'
        ]
        read_only_fields = ['id', 'created_at', 'is_read']