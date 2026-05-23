# ═══════════════════════════════════════════
# portfolio/urls.py
# API endpoint URLs
# ═══════════════════════════════════════════

'''
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

# ── Router ────────────────────────────────
# Router automatically creates these URLs:
# GET    /api/skills/      → list all skills
# POST   /api/skills/      → create skill
# GET    /api/skills/1/    → get skill by id
# PUT    /api/skills/1/    → update skill
# DELETE /api/skills/1/    → delete skill
# All from ONE line of code!

router = DefaultRouter()
router.register('skills',      views.SkillViewSet)
router.register('projects',    views.ProjectViewSet)
router.register('experience',  views.ExperienceViewSet)
router.register('education',   views.EducationViewSet)
router.register('messages',    views.ContactMessageViewSet)

urlpatterns = [
    # All router URLs
    path('', include(router.urls)),

    # Profile (only one profile exists)
    # GET /api/profile/  → get your profile
    path('profile/',
         views.ProfileView.as_view(),
         name='profile'),

    # Contact form submission
    # POST /api/contact/  → send message
    path('contact/',
         views.ContactFormView.as_view(),
         name='contact'),
]
'''
# ═══════════════════════════════════════════
# portfolio/urls.py
# All API endpoint URLs
# ═══════════════════════════════════════════

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

# Router auto-generates all CRUD URLs
router = DefaultRouter()
router.register(
    'skills',
    views.SkillViewSet,
    basename='skill'
)
router.register(
    'projects',
    views.ProjectViewSet,
    basename='project'
)
router.register(
    'experience',
    views.ExperienceViewSet,
    basename='experience'
)
router.register(
    'education',
    views.EducationViewSet,
    basename='education'
)
router.register(
    'messages',
    views.ContactMessageViewSet,
    basename='message'
)

urlpatterns = [
    # All ViewSet URLs from router
    path('', include(router.urls)),

    # Single profile endpoint
    path(
        'profile/',
        views.ProfileView.as_view(),
        name='profile'
    ),

    # Contact form submission
    path(
        'contact/',
        views.ContactFormView.as_view(),
        name='contact'
    ),
]