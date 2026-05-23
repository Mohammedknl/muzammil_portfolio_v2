# ═══════════════════════════════════════════
# portfolio/views.py
# API Views — Handle all requests
# ═══════════════════════════════════════════

from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import (
    IsAuthenticatedOrReadOnly,
    AllowAny
)
from django.shortcuts import get_object_or_404

from .models import (
    Profile, Skill, Project,
    Experience, Education, ContactMessage
)
from .serializers import (
    ProfileSerializer,
    SkillSerializer,
    ProjectSerializer,
    ExperienceSerializer,
    EducationSerializer,
    ContactMessageSerializer,
    ContactFormSerializer
)


# ─────────────────────────────────────────
# 1. PROFILE VIEW
# GET /api/profile/
# Returns single profile object
# ─────────────────────────────────────────
class ProfileView(APIView):

    # AllowAny = No authentication needed
    # Anyone can view your profile
    permission_classes = [AllowAny]

    def get(self, request):
        # Get first (and only) profile
        profile = Profile.objects.first()

        if not profile:
            return Response(
                {'error': 'Profile not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        # Pass request to serializer context
        # Needed to build absolute image URLs
        serializer = ProfileSerializer(
            profile,
            context={'request': request}
        )
        return Response(serializer.data)


# ─────────────────────────────────────────
# 2. SKILL VIEWSET
# GET /api/skills/        → All skills
# GET /api/skills/1/      → Single skill
# GET /api/skills/?category=python → Filtered
# ─────────────────────────────────────────
class SkillViewSet(viewsets.ReadOnlyModelViewSet):

    # ReadOnlyModelViewSet = Only GET allowed
    # No POST/PUT/DELETE from frontend
    serializer_class   = SkillSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        # Start with all skills
        queryset = Skill.objects.all()

        # Check if category filter provided
        # GET /api/skills/?category=python
        category = self.request.query_params.get(
            'category'
        )

        if category:
            queryset = queryset.filter(
                category=category
            )

        return queryset


# ─────────────────────────────────────────
# 3. PROJECT VIEWSET
# GET /api/projects/              → All projects
# GET /api/projects/?featured=true → Featured only
# GET /api/projects/?category=django → By category
# ─────────────────────────────────────────
class ProjectViewSet(viewsets.ReadOnlyModelViewSet):

    serializer_class   = ProjectSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Project.objects.all()

        # Filter by featured
        # GET /api/projects/?featured=true
        featured = self.request.query_params.get(
            'featured'
        )
        if featured == 'true':
            queryset = queryset.filter(
                is_featured=True
            )

        # Filter by category
        # GET /api/projects/?category=django
        category = self.request.query_params.get(
            'category'
        )
        if category:
            queryset = queryset.filter(
                category=category
            )

        return queryset

    def get_serializer_context(self):
        # Pass request to serializer
        # Needed for image URL building
        return {'request': self.request}


# ─────────────────────────────────────────
# 4. EXPERIENCE VIEWSET
# GET /api/experience/  → All experiences
# ─────────────────────────────────────────
class ExperienceViewSet(viewsets.ReadOnlyModelViewSet):

    queryset           = Experience.objects.all()
    serializer_class   = ExperienceSerializer
    permission_classes = [AllowAny]


# ─────────────────────────────────────────
# 5. EDUCATION VIEWSET
# GET /api/education/  → All education
# ─────────────────────────────────────────
class EducationViewSet(viewsets.ReadOnlyModelViewSet):

    queryset           = Education.objects.all()
    serializer_class   = EducationSerializer
    permission_classes = [AllowAny]


# ─────────────────────────────────────────
# 6. CONTACT MESSAGE VIEWSET
# Admin only — view received messages
# ─────────────────────────────────────────
class ContactMessageViewSet(viewsets.ReadOnlyModelViewSet):

    queryset           = ContactMessage.objects.all()
    serializer_class   = ContactMessageSerializer
    # Only authenticated admin can view messages
    permission_classes = [IsAuthenticatedOrReadOnly]


# ─────────────────────────────────────────
# 7. CONTACT FORM VIEW
# POST /api/contact/
# Anyone can submit contact form
# ─────────────────────────────────────────
class ContactFormView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):
        # Validate submitted data
        serializer = ContactFormSerializer(
            data=request.data
        )

        if serializer.is_valid():
            # Save to database
            ContactMessage.objects.create(
                name    = serializer.validated_data['name'],
                email   = serializer.validated_data['email'],
                phone   = serializer.validated_data.get('phone', ''),
                subject = serializer.validated_data['subject'],
                service = serializer.validated_data.get('service', ''),
                message = serializer.validated_data['message'],
            )

            return Response(
                {
                    'success': True,
                    'message': (
                        f"Thank you "
                        f"{serializer.validated_data['name']}! "
                        f"Your message has been sent. "
                        f"I will reply within 24 hours."
                    )
                },
                status=status.HTTP_201_CREATED
            )

        # If validation fails return errors
        return Response(
            {
                'success': False,
                'errors': serializer.errors
            },
            status=status.HTTP_400_BAD_REQUEST
        )