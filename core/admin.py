from django.contrib import admin
from unfold.admin import ModelAdmin

from .models import Profile, Project, Certification, Message


@admin.register(Profile)
class ProfileAdmin(ModelAdmin):
    list_display = ('full_name', 'role', 'email')


@admin.register(Project)
class ProjectAdmin(ModelAdmin):
    list_display = ('title', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('title', 'description')


@admin.register(Certification)
class CertificationAdmin(ModelAdmin):
    list_display = ('title', 'institution', 'date_obtained')
    list_filter = ('date_obtained',)
    search_fields = ('title', 'institution')


@admin.register(Message)
class MessageAdmin(ModelAdmin):
    list_display = ('name', 'email', 'created_at', 'is_read')
    list_filter = ('is_read', 'created_at')
    search_fields = ('name', 'email', 'content')
