# ═══════════════════════════════════════════
# config/settings.py
# Complete settings for Muzammil Portfolio v2
# ═══════════════════════════════════════════

from pathlib import Path
from dotenv import load_dotenv
from datetime import timedelta
import os

# Load .env file
load_dotenv()

# ── Base Directory ────────────────────────
BASE_DIR = Path(__file__).resolve().parent.parent

# ── Security ─────────────────────────────
SECRET_KEY = os.getenv(
    'SECRET_KEY',
    'fallback-secret-key-change-in-production'
)
DEBUG = os.getenv('DEBUG', 'True') == 'True'

ALLOWED_HOSTS = [
    'localhost',
    '127.0.0.1',
    'mdmuzammil.pythonanywhere.com',  # Add this for production
]

# ── Installed Apps ────────────────────────
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    # Third party apps
    'rest_framework',           # Django REST Framework
    'rest_framework_simplejwt', # JWT Authentication
    'corsheaders',              # CORS for React

    # Our app
    'portfolio',
]

# ── Middleware ────────────────────────────
# Middleware = Code that runs on every
# request before reaching your view
MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware', # Must be FIRST
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

# ── Templates ─────────────────────────────
TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

# ── Database ──────────────────────────────
# SQLite for development
# Easy to switch to PostgreSQL for production
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

# ── Password Validators ───────────────────
AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

# ── Internationalization ──────────────────
LANGUAGE_CODE = 'en-us'
TIME_ZONE     = 'Asia/Kolkata'  # Indian timezone
USE_I18N      = True
USE_TZ        = True

# ── Static & Media Files ──────────────────
STATIC_URL  = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

MEDIA_URL  = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# ═══════════════════════════════════════════
# DJANGO REST FRAMEWORK SETTINGS
# ═══════════════════════════════════════════
REST_FRAMEWORK = {
    # Default authentication method
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
    # Default permission — anyone can READ
    # Only authenticated can WRITE
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticatedOrReadOnly',
    ],
    # Return JSON by default
    'DEFAULT_RENDERER_CLASSES': [
        'rest_framework.renderers.JSONRenderer',
        'rest_framework.renderers.BrowsableAPIRenderer',
    ],
}

# ═══════════════════════════════════════════
# JWT SETTINGS
# ═══════════════════════════════════════════
SIMPLE_JWT = {
    # Access token expires in 60 minutes
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=60),
    # Refresh token expires in 7 days
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    'ROTATE_REFRESH_TOKENS': True,
    'BLACKLIST_AFTER_ROTATION': True,
    'AUTH_HEADER_TYPES': ('Bearer',),
}

# ═══════════════════════════════════════════
# CORS SETTINGS
# ═══════════════════════════════════════════
# CORS = Cross Origin Resource Sharing
# This allows React (port 5173) to talk
# to Django (port 8000)
# Without this browser BLOCKS the request!

CORS_ALLOWED_ORIGINS = [
    'http://localhost:5173',  # React dev server
    'http://localhost:3000',  # Alternative React port
    'http://127.0.0.1:5173',
    'http://127.0.0.1:3000',
    # Add your live frontend URL here later during production
    'https://mdmuzammil.pythonanywhere.com',
]

# Allow cookies and auth headers
CORS_ALLOW_CREDENTIALS = True

# Allow these headers in requests
CORS_ALLOW_HEADERS = [
    'accept',
    'accept-encoding',
    'authorization',
    'content-type',
    'origin',
    'user-agent',
    'x-csrftoken',
    'x-requested-with',
]

# Static files added for production
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'