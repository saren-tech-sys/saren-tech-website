export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || '/api';

// Set VITE_WHATSAPP_NUMBER in frontend/.env (digits with country code, e.g. 919876543210)
export const WHATSAPP_NUMBER =
  (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');

export const CONTACT_EMAIL = 'info.sarentechnology@zohomail.in';

export const SOCIAL_URLS = {
  instagram:
    import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/saren_tech/',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/',
  facebook: import.meta.env.VITE_FACEBOOK_URL || 'https://www.facebook.com/',
  x: import.meta.env.VITE_X_URL || 'https://x.com/',
  youtube: import.meta.env.VITE_YOUTUBE_URL || 'https://www.youtube.com/',
};

export const TOKEN_KEY = 'access_token';
export const REFRESH_TOKEN_KEY = 'refresh_token';
