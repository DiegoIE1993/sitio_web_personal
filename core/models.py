from django.db import models
from django.core.validators import FileExtensionValidator

# Definición de modelos
#--- Perlfil ---
class Profile(models.Model):
    # Definición de campos del modelo profile.
    full_name = models.CharField(max_length=100, verbose_name="Nombre Completo")
    role = models.CharField(max_length=100, verbose_name="Profesión")
    biography = models.TextField(verbose_name="Biografía")
    profile_image = models.ImageField(upload_to='profile/', blank=True, verbose_name="Foto de Perfil")
    resume = models.FileField(upload_to='resume/', blank=True, validators=[FileExtensionValidator(allowed_extensions=['pdf'])], verbose_name="Hoja de Vida")
    github = models.URLField(blank=True, verbose_name="GitHub")
    linkedin = models.URLField(blank=True, verbose_name="LinkedIn")
    email = models.EmailField(blank=True, verbose_name="Correo Electrónico")

    class Meta:
        verbose_name = "Perfil"
        verbose_name_plural = "Perfil"

    def __str__(self):
        return self.full_name
    
    
#--- Proyectos ---
class Project(models.Model):
    #Definición campos del modelo Project
    title = models.CharField(max_length=200, verbose_name="Título")
    description = models.TextField(verbose_name="Descripción")
    image = models.ImageField(upload_to='proyectos/', blank=True, null=True, verbose_name="Imagen")
    link = models.URLField(blank=True, null= True, verbose_name="Enlace del Proyecto")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Fecha de Creación")
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = "Proyecto"
        verbose_name_plural = "Proyectos"
        
    
    def __str__(self):
        return self.title

#Certificaciones
class Certification(models.Model):
    #Definicion de campos del modelo Certification
    title = models.CharField(max_length=200, verbose_name="Título")
    institution = models.CharField(max_length=200, verbose_name="Institución")
    date_obtained = models.DateField(verbose_name="Fecha de Obtención")
    certificate_file = models.FileField(
        upload_to='certifications/', 
        blank=True,
        validators=[FileExtensionValidator(allowed_extensions=['pdf', 'png', 'jpg', 'jpeg'])], 
        verbose_name="Archivo del Certificado",
    )
    credential_url = models.URLField(blank=True, verbose_name="Enlace de verificación")
    
    class Meta:
        ordering = ['-date_obtained', 'title']
        verbose_name = "Certificación"
        verbose_name_plural = "Certificaciones"
    
    def __str__(self):
        return f"{self.title} - {self.institution}"


# Mensaje de contacto ---
class Message(models.Model):
    #Definicion de campos del modelo Message
    name = models.CharField(max_length=100, verbose_name="Nombre")
    email = models.EmailField(verbose_name="Correo Electrónico")
    content = models.TextField(verbose_name="Mensaje")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Fecha")
    is_read = models.BooleanField(default=False, verbose_name="Leído")
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = "Mensaje"
        verbose_name_plural = "Mensajes"
    
    def __str__(self):
        return f"Mensaje de {self.name}"