# ═══════════════════════════════════════════
# portfolio/serializers.py
# Converts models to JSON and validates data
# ═══════════════════════════════════════════

from rest_framework import serializers
from .models import (
    Profile, Skill, Project,
    Experience, Education, ContactMessage
)


# ─────────────────────────────────────────
# 1. PROFILE SERIALIZER
# ─────────────────────────────────────────
class ProfileSerializer(serializers.ModelSerializer):
    # SerializerMethodField = Custom computed field
    # Calls get_<fieldname> method automatically
    profile_image_url = serializers.SerializerMethodField()
    resume_file_url   = serializers.SerializerMethodField()

    class Meta:
        # model = Which model to serialize
        model = Profile
        # fields = Which fields to include in JSON
        fields = [
            'id',
            'full_name',
            'title',
            'bio',
            'short_bio',
            'profile_image',
            'profile_image_url',
            'email',
            'phone',
            'location',
            'address',
            'github_url',
            'linkedin_url',
            'whatsapp_number',
            'years_experience',
            'students_trained',
            'projects_completed',
            'completion_rate',
            'resume_file',
            'resume_file_url',
        ]

    # Returns full URL for profile image
    # request.build_absolute_uri builds:
    # http://localhost:8000/media/profile/photo.jpg
    def get_profile_image_url(self, obj):
        request = self.context.get('request')
        if obj.profile_image and request:
            return request.build_absolute_uri(
                obj.profile_image.url
            )
        return None

    def get_resume_file_url(self, obj):
        request = self.context.get('request')
        if obj.resume_file and request:
            return request.build_absolute_uri(
                obj.resume_file.url
            )
        return None


# ─────────────────────────────────────────
# 2. SKILL SERIALIZER
# ─────────────────────────────────────────
class SkillSerializer(serializers.ModelSerializer):

    # source = reads from model's get_FOO_display()
    # Converts 'python' → 'Python & Libraries'
    category_display = serializers.CharField(
        source='get_category_display',
        read_only=True
    )

    class Meta:
        model  = Skill
        fields = [
            'id',
            'name',
            'percentage',
            'category',
            'category_display',
            'icon',
            'order',
        ]


# ─────────────────────────────────────────
# 3. PROJECT SERIALIZER
# ─────────────────────────────────────────
class ProjectSerializer(serializers.ModelSerializer):

    # Convert tech_stack string to list
    # "Python, Django" → ["Python", "Django"]
    tech_list = serializers.SerializerMethodField()
    image_url = serializers.SerializerMethodField()
    category_display = serializers.CharField(
        source='get_category_display',
        read_only=True
    )

    class Meta:
        model  = Project
        fields = [
            'id',
            'title',
            'description',
            'tech_stack',
            'tech_list',
            'category',
            'category_display',
            'image',
            'image_url',
            'github_link',
            'live_link',
            'is_featured',
            'order',
            'created_at',
        ]

    def get_tech_list(self, obj):
        return obj.get_tech_list()

    def get_image_url(self, obj):
        request = self.context.get('request')
        if obj.image and request:
            return request.build_absolute_uri(
                obj.image.url
            )
        return None


# ─────────────────────────────────────────
# 4. EXPERIENCE SERIALIZER
# ─────────────────────────────────────────
class ExperienceSerializer(serializers.ModelSerializer):

    # Convert responsibilities text to list
    responsibilities_list = serializers.SerializerMethodField()

    class Meta:
        model  = Experience
        fields = [
            'id',
            'job_title',
            'company',
            'location',
            'start_date',
            'end_date',
            'is_current',
            'responsibilities',
            'responsibilities_list',
            'order',
        ]

    def get_responsibilities_list(self, obj):
        return obj.get_responsibilities_list()


# ─────────────────────────────────────────
# 5. EDUCATION SERIALIZER
# ─────────────────────────────────────────
class EducationSerializer(serializers.ModelSerializer):

    class Meta:
        model  = Education
        fields = [
            'id',
            'degree',
            'institution',
            'year_start',
            'year_end',
            'description',
            'order',
        ]


# ─────────────────────────────────────────
# 6. CONTACT MESSAGE SERIALIZER
# ─────────────────────────────────────────
class ContactMessageSerializer(serializers.ModelSerializer):

    class Meta:
        model  = ContactMessage
        fields = [
            'id',
            'name',
            'email',
            'phone',
            'subject',
            'service',
            'message',
            'status',
            'received_at',
        ]
        # read_only = Cannot be set by user submitting form
        read_only_fields = ['status', 'received_at']


# ─────────────────────────────────────────
# 7. CONTACT FORM SERIALIZER
# Separate serializer for form submission
# Only accepts fields user should fill
# ─────────────────────────────────────────
class ContactFormSerializer(serializers.Serializer):

    name    = serializers.CharField(max_length=100)
    email   = serializers.EmailField()
    phone   = serializers.CharField(
        max_length=20,
        required=False,
        allow_blank=True
    )
    subject = serializers.CharField(max_length=200)
    service = serializers.CharField(
        max_length=100,
        required=False,
        allow_blank=True
    )
    message = serializers.CharField()

    # validate() runs after all field validation
    # Good place for cross-field validation
    def validate(self, data):
        if len(data.get('message', '')) < 10:
            raise serializers.ValidationError({
                'message': 'Message must be at least 10 characters'
            })
        return data