# ═══════════════════════════════════════════
# portfolio/admin.py
# Admin panel configuration
# ═══════════════════════════════════════════

from django.contrib import admin
from django.utils.html import format_html
from .models import (
    Profile, Skill, Project,
    Experience, Education, ContactMessage
)

# ── Admin Branding ────────────────────────
admin.site.site_header  = 'Muzammil Portfolio Admin'
admin.site.site_title   = 'Portfolio Admin'
admin.site.index_title  = 'Welcome Muzammil!'

# ── Profile ──────────────────────────────
@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = [
        'full_name', 'title',
        'email', 'phone',
        'image_preview'
    ]
    readonly_fields = ['image_preview']

    def image_preview(self, obj):
        if obj.profile_image:
            return format_html(
                '<img src="{}" style="'
                'width:60px; height:60px;'
                'border-radius:50%;'
                'object-fit:cover;"/>',
                obj.profile_image.url
            )
        return 'No image'
    image_preview.short_description = 'Photo'


# ── Skill ────────────────────────────────
@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display  = [
        'name', 'category',
        'percentage', 'order'
    ]
    list_editable = ['percentage', 'order']
    list_filter   = ['category']
    search_fields = ['name']


# ── Project ──────────────────────────────
@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display  = [
        'title', 'category',
        'is_featured', 'order'
    ]
    list_editable = ['is_featured', 'order']
    list_filter   = ['category', 'is_featured']
    search_fields = ['title', 'tech_stack']


# ── Experience ───────────────────────────
@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display  = [
        'job_title', 'company',
        'start_date', 'end_date',
        'is_current'
    ]
    list_editable = ['is_current']


# ── Education ────────────────────────────
@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = [
        'degree', 'institution',
        'year_start', 'year_end'
    ]


# ── Contact Messages ─────────────────────
@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = [
        'name', 'email',
        'subject', 'status',
        'received_at'
    ]
    list_filter   = ['status']
    list_editable = ['status']
    readonly_fields = [
        'name', 'email', 'phone',
        'subject', 'service',
        'message', 'received_at'
    ]