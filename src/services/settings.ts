import { supabase } from '../lib/supabase';
import { SiteSettings } from '../types';
import { SITE_CONFIG } from '../config/site';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  site_name: SITE_CONFIG.name,
  site_description: SITE_CONFIG.description,
  logo_url: SITE_CONFIG.logoUrl,
  favicon_url: SITE_CONFIG.faviconUrl,
  contact_email: SITE_CONFIG.contactEmail,
  facebook_url: SITE_CONFIG.facebookUrl,
  instagram_url: SITE_CONFIG.instagramUrl,
  youtube_url: SITE_CONFIG.youtubeUrl,
  tiktok_url: SITE_CONFIG.tiktokUrl,
  telegram_url: SITE_CONFIG.telegramUrl,
  whatsapp_url: SITE_CONFIG.whatsappUrl,
};

let memorySettings = { ...DEFAULT_SITE_SETTINGS };

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .limit(1)
      .maybeSingle();

    if (error || !data) {
      return memorySettings;
    }
    return data as SiteSettings;
  } catch (err) {
    return memorySettings;
  }
}

export async function updateSiteSettings(settings: Partial<SiteSettings>): Promise<SiteSettings> {
  try {
    const current = await getSiteSettings();
    let query;

    if (current && current.id) {
      query = supabase
        .from('site_settings')
        .update(settings)
        .eq('id', current.id)
        .select()
        .single();
    } else {
      query = supabase
        .from('site_settings')
        .insert([settings])
        .select()
        .single();
    }

    const { data, error } = await query;

    if (error) {
      memorySettings = { ...memorySettings, ...settings, updated_at: new Date().toISOString() };
      return memorySettings;
    }
    return data as SiteSettings;
  } catch (err) {
    memorySettings = { ...memorySettings, ...settings, updated_at: new Date().toISOString() };
    return memorySettings;
  }
}
