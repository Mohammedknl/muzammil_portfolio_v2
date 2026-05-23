# ═══════════════════════════════════════════
# portfolio/models.py
# Database models for Muzammil Portfolio
# ═══════════════════════════════════════════

from django.db import models


# ─────────────────────────────────────────
# 1. PROFILE MODEL
# Stores your personal information
# Only ONE profile entry needed
# ─────────────────────────────────────────
class Profile(models.Model):
    # CharField = Short text (max_length required)
    full_name = models.CharField(max_length=200)

    # Your job title shown on portfolio
    title = models.CharField(max_length=200)

    # TextField = Long text (no max_length needed)
    bio = models.TextField()

    # Short bio for hero section
    short_bio = models.CharField(
        max_length=300,
        blank=True  # Optional field
    )

    # ImageField = Handles image upload
    # upload_to = folder inside media/
    profile_image = models.ImageField(
        upload_to='profile/',
        blank=True,
        null=True  # Can be empty in database
    )

    # Contact info
    email    = models.EmailField()
    phone    = models.CharField(max_length=20)
    location = models.CharField(max_length=200)
    address  = models.CharField(
        max_length=300,
        blank=True
    )

    # Social links (URLField validates URL format)
    github_url   = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)
    whatsapp_number = models.CharField(
        max_length=20,
        blank=True
    )

    # Stats shown on hero section
    years_experience   = models.PositiveIntegerField(default=0)
    students_trained   = models.PositiveIntegerField(default=0)
    projects_completed = models.PositiveIntegerField(default=0)
    completion_rate    = models.PositiveIntegerField(default=100)

    # Resume PDF upload
    resume_file = models.FileField(
        upload_to='resume/',
        blank=True,
        null=True
    )

    # Meta = Extra settings for the model
    class Meta:
        verbose_name        = 'Profile'
        verbose_name_plural = 'Profile'

    # __str__ = How object shows in admin panel
    def __str__(self):
        return self.full_name


# ─────────────────────────────────────────
# 2. SKILL MODEL
# Stores your technical skills
# ─────────────────────────────────────────
class Skill(models.Model):

    # Choices = Dropdown options
    # Format: ('db_value', 'Display Name')
    CATEGORY_CHOICES = [
        ('python',   'Python & Libraries'),
        ('web',      'Web Technologies'),
        ('database', 'Database'),
        ('tools',    'Tools & Others'),
    ]

    name     = models.CharField(max_length=100)

    # PositiveIntegerField = Only 0 or positive numbers
    percentage = models.PositiveIntegerField(
        default=80,
        help_text='Skill level 0 to 100'
    )

    category = models.CharField(
        max_length=50,
        choices=CATEGORY_CHOICES,
        default='python'
    )

    # Font Awesome icon class
    icon = models.CharField(
        max_length=100,
        blank=True,
        help_text='e.g. fa-python'
    )

    # Controls display order in frontend
    order = models.PositiveIntegerField(default=0)

    class Meta:
        # Order by 'order' field then 'name'
        ordering            = ['order', 'name']
        verbose_name        = 'Skill'
        verbose_name_plural = 'Skills'

    def __str__(self):
        return f"{self.name} ({self.percentage}%)"


# ─────────────────────────────────────────
# 3. PROJECT MODEL
# Stores your portfolio projects
# ─────────────────────────────────────────
class Project(models.Model):

    CATEGORY_CHOICES = [
        ('python',  'Python'),
        ('django',  'Django'),
        ('data',    'Data Analysis'),
        ('web',     'Web Development'),
        ('other',   'Other'),
    ]

    title       = models.CharField(max_length=200)
    description = models.TextField()

    # Comma separated e.g. "Python, Django, MySQL"
    tech_stack = models.CharField(
        max_length=300,
        help_text='Comma separated e.g. Python, Django'
    )

    category = models.CharField(
        max_length=50,
        choices=CATEGORY_CHOICES,
        default='python'
    )

    # Project image
    image = models.ImageField(
        upload_to='projects/',
        blank=True,
        null=True
    )

    # Project links
    github_link = models.URLField(blank=True, null=True)
    live_link   = models.URLField(blank=True, null=True)

    # BooleanField = True or False checkbox
    is_featured = models.BooleanField(
        default=False,
        help_text='Show on homepage'
    )

    order = models.PositiveIntegerField(default=0)

    # auto_now_add = Automatically set when created
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering            = ['order', '-created_at']
        verbose_name        = 'Project'
        verbose_name_plural = 'Projects'

    def __str__(self):
        return self.title

    # Custom method to return tech stack as list
    # This will be useful in serializer
    def get_tech_list(self):
        return [
            tech.strip()
            for tech in self.tech_stack.split(',')
            if tech.strip()
        ]


# ─────────────────────────────────────────
# 4. EXPERIENCE MODEL
# Stores your work experience
# ─────────────────────────────────────────
class Experience(models.Model):

    job_title = models.CharField(max_length=200)
    company   = models.CharField(max_length=200)
    location  = models.CharField(
        max_length=200,
        blank=True
    )

    # Using CharField for dates like "Feb 2019"
    # More flexible than DateField
    start_date = models.CharField(
        max_length=20,
        help_text='e.g. Feb 2019'
    )
    end_date = models.CharField(
        max_length=20,
        default='Present',
        help_text='e.g. Dec 2022 or Present'
    )

    # Is this your current job?
    is_current = models.BooleanField(default=False)

    # Each responsibility on a new line
    responsibilities = models.TextField(
        help_text='Each responsibility on a new line'
    )

    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering            = ['order']
        verbose_name        = 'Experience'
        verbose_name_plural = 'Experiences'

    def __str__(self):
        return f"{self.job_title} at {self.company}"

    # Returns responsibilities as a Python list
    # Split by newline character
    def get_responsibilities_list(self):
        return [
            r.strip()
            for r in self.responsibilities.split('\n')
            if r.strip()
        ]


# ─────────────────────────────────────────
# 5. EDUCATION MODEL
# Stores your academic background
# ─────────────────────────────────────────
class Education(models.Model):

    degree      = models.CharField(max_length=200)
    institution = models.CharField(max_length=200)
    year_start  = models.CharField(max_length=10)
    year_end    = models.CharField(max_length=10)

    # Optional description
    description = models.TextField(blank=True)

    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering            = ['order', '-year_end']
        verbose_name        = 'Education'
        verbose_name_plural = 'Education'

    def __str__(self):
        return f"{self.degree} - {self.institution}"


# ─────────────────────────────────────────
# 6. CONTACT MESSAGE MODEL
# Stores messages from contact form
# ─────────────────────────────────────────
class ContactMessage(models.Model):

    STATUS_CHOICES = [
        ('new',     'New'),
        ('read',    'Read'),
        ('replied', 'Replied'),
    ]

    name    = models.CharField(max_length=100)
    email   = models.EmailField()
    phone   = models.CharField(
        max_length=20,
        blank=True
    )
    subject = models.CharField(max_length=200)
    service = models.CharField(
        max_length=100,
        blank=True,
        help_text='Service they are interested in'
    )
    message = models.TextField()

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='new'
    )

    # auto_now_add = Set automatically when message arrives
    received_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering            = ['-received_at']
        verbose_name        = 'Contact Message'
        verbose_name_plural = 'Contact Messages'

    def __str__(self):
        return f"{self.name} - {self.subject}"