from rest_framework import serializers
from .models import (
    ClientReview,
    ContactInquiry,
    FAQItem,
    Project,
    Service,
    SiteSettings,
    TeamMember,
)


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = [
            'id',
            'title',
            'slug',
            'visual_label',
            'short_description',
            'features',
            'tags',
            'image',
            'image_url',
            'is_active',
            'order',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = [
            'id',
            'title',
            'slug',
            'category',
            'summary',
            'client_name',
            'tech_stack',
            'thumbnail',
            'thumbnail_url',
            'live_url',
            'featured',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']


class ContactInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactInquiry
        fields = [
            'id',
            'name',
            'email',
            'phone',
            'service_interest',
            'message',
            'is_resolved',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']


class ClientReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClientReview
        fields = ['id', 'client_name', 'role', 'rating', 'quote', 'is_published', 'order', 'created_at']
        read_only_fields = ['id', 'created_at']


class TeamMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeamMember
        fields = [
            'id',
            'name',
            'designation',
            'description',
            'skills',
            'image',
            'image_url',
            'is_active',
            'order',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']


class FAQItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQItem
        fields = ['id', 'question', 'answer', 'is_active', 'order', 'created_at']
        read_only_fields = ['id', 'created_at']


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = [
            'id',
            'email',
            'whatsapp_number',
            'instagram_url',
            'linkedin_url',
            'facebook_url',
            'x_url',
            'youtube_url',
            'updated_at',
        ]
        read_only_fields = ['id', 'updated_at']
