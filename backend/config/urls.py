# ═══════════════════════════════════════════
# config/urls.py
# Main URL configuration
# ═══════════════════════════════════════════

from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import TemplateView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    # Django admin panel
    path('admin/', admin.site.urls),

    # ── API URLs ──────────────────────────
    # All portfolio API endpoints
    # Example: /api/profile/
    #          /api/skills/
    #          /api/projects/
    path('api/', include('portfolio.urls')),

    # ── JWT Auth URLs ─────────────────────
    # POST /api/token/       → Get access + refresh token
    # POST /api/token/refresh/ → Get new access token
    path('api/token/',TokenObtainPairView.as_view(),name='token_obtain_pair'),

    path('api/token/refresh/',TokenRefreshView.as_view(),name='token_refresh'),
]

# ── Serve Media Files in Development ─────
# This serves uploaded images locally
# In production a proper file server handles this
# if settings.DEBUG:
#     urlpatterns += static(settings.MEDIA_URL,document_root=settings.MEDIA_ROOT)
#below settings changed for production
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)