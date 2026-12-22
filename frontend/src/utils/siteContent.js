import api from '../services/api';
import { SERVICES_DATA } from '../data/servicesData';
import { TEAM_DATA } from '../components/Team/teamData';
import { CONTACT_EMAIL, SOCIAL_URLS, WHATSAPP_NUMBER } from './constants';
import { GlobeCodeIcon } from '../components/common/Icons';

const CACHE_PREFIX = 'saren_api_cache:';
const CACHE_TTL_MS = 60 * 1000;
const inflightRequests = new Map();

function readCacheEntry(endpoint) {
  try {
    const raw = sessionStorage.getItem(`${CACHE_PREFIX}${endpoint}`);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeCacheEntry(endpoint, data) {
  try {
    sessionStorage.setItem(
      `${CACHE_PREFIX}${endpoint}`,
      JSON.stringify({ ts: Date.now(), data })
    );
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export function clearSiteContentCache() {
  inflightRequests.clear();
  try {
    const keys = [];
    for (let i = 0; i < sessionStorage.length; i += 1) {
      const k = sessionStorage.key(i);
      if (k && k.startsWith(CACHE_PREFIX)) keys.push(k);
    }
    keys.forEach((k) => sessionStorage.removeItem(k));
  } catch {
    // Ignore
  }
}

export function getCachedEndpointData(endpoint) {
  return readCacheEntry(endpoint)?.data ?? null;
}

export async function cachedApiGet(endpoint, { force = false } = {}) {
  const cached = !force ? readCacheEntry(endpoint) : null;
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }

  if (inflightRequests.has(endpoint)) {
    return inflightRequests.get(endpoint);
  }

  const req = api
    .get(endpoint)
    .then(({ data }) => {
      writeCacheEntry(endpoint, data);
      return data;
    })
    .finally(() => {
      inflightRequests.delete(endpoint);
    });

  inflightRequests.set(endpoint, req);
  return req;
}

export function mapServicesList(list) {
  return list.map((item, idx) => {
    const localMatch = SERVICES_DATA.find((s) => s.id === item.slug);
    return {
      id: item.slug,
      number: String(idx + 1).padStart(2, '0'),
      visualSlot: localMatch?.visualSlot || 'website',
      visualLabel:
        item.visual_label || localMatch?.visualLabel || item.title.toUpperCase(),
      icon: localMatch?.icon || GlobeCodeIcon,
      image: item.image || item.image_url || localMatch?.image || null,
      title: item.title,
      description: item.short_description,
      features: item.features
        ? item.features
            .split('\n')
            .map((f) => f.trim())
            .filter(Boolean)
        : localMatch?.features || [],
      tags: item.tags
        ? item.tags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        : localMatch?.tags || [],
    };
  });
}

export async function fetchServicesWithFallback() {
  try {
    const data = await cachedApiGet('/services/');
    const list = Array.isArray(data) ? data : data?.results || [];
    if (list.length === 0) return SERVICES_DATA;
    return mapServicesList(list);
  } catch {
    return SERVICES_DATA;
  }
}

export function mapTeamList(list) {
  return list.map((item, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const initials = (item.name || `TM ${num}`)
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    return {
      id: `api-member-${item.id}`,
      number: num,
      initials,
      name: item.name,
      designation: item.designation,
      image: item.image || item.image_url || null,
      description: item.description,
      skills: item.skills
        ? item.skills
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      socialLinks: [],
    };
  });
}

export async function fetchTeamWithFallback() {
  try {
    const data = await cachedApiGet('/team/');
    const list = Array.isArray(data) ? data : data?.results || [];
    if (list.length === 0) return TEAM_DATA;
    return mapTeamList(list);
  } catch {
    return TEAM_DATA;
  }
}

export function mapSiteSettings(data) {
  if (!data) {
    return {
      email: CONTACT_EMAIL,
      whatsappNumber: WHATSAPP_NUMBER,
      socials: SOCIAL_URLS,
    };
  }
  return {
    email: data.email || CONTACT_EMAIL,
    whatsappNumber: (data.whatsapp_number || WHATSAPP_NUMBER || '').replace(/\D/g, ''),
    socials: {
      instagram: data.instagram_url || SOCIAL_URLS.instagram,
      linkedin: data.linkedin_url || SOCIAL_URLS.linkedin,
      facebook: data.facebook_url || SOCIAL_URLS.facebook,
      x: data.x_url || SOCIAL_URLS.x,
      youtube: data.youtube_url || SOCIAL_URLS.youtube,
    },
  };
}

export async function fetchSiteSettingsWithFallback() {
  try {
    const data = await cachedApiGet('/settings/');
    return mapSiteSettings(data);
  } catch {
    return mapSiteSettings(null);
  }
}
