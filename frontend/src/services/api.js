// ═══════════════════════════════════════════
// src/services/api.js
// Central place for ALL API calls to Django
// ═══════════════════════════════════════════

import axios from 'axios'

// ── Base Configuration ────────────────────
// All requests go to Django backend
// Change this URL when deploying
const BASE_URL = 'http://127.0.0.1:8000/api'

// Create axios instance with default config
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // Timeout after 10 seconds
  timeout: 10000,
})

// ─────────────────────────────────────────
// API FUNCTIONS
// Each function calls one Django endpoint
// ─────────────────────────────────────────

// ── Profile ──────────────────────────────
// GET /api/profile/
export const getProfile = () =>
  api.get('/profile/')

// ── Skills ───────────────────────────────
// GET /api/skills/
export const getSkills = () =>
  api.get('/skills/')

// GET /api/skills/?category=python
export const getSkillsByCategory = (category) =>
  api.get(`/skills/?category=${category}`)

// ── Projects ─────────────────────────────
// GET /api/projects/
export const getProjects = () =>
  api.get('/projects/')

// GET /api/projects/?featured=true
export const getFeaturedProjects = () =>
  api.get('/projects/?featured=true')

// GET /api/projects/?category=django
export const getProjectsByCategory = (category) =>
  api.get(`/projects/?category=${category}`)

// ── Experience ───────────────────────────
// GET /api/experience/
export const getExperience = () =>
  api.get('/experience/')

// ── Education ────────────────────────────
// GET /api/education/
export const getEducation = () =>
  api.get('/education/')

// ── Contact Form ─────────────────────────
// POST /api/contact/
export const sendContactMessage = (formData) =>
  api.post('/contact/', formData)

// ── Default Export ────────────────────────
export default api