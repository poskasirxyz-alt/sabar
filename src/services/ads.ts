import { supabase } from '../lib/supabase';
import { Ad, AdPosition } from '../types';

export const INITIAL_ADS: Ad[] = [
  {
    id: 'ad111111-1111-1111-1111-111111111111',
    title: 'Promo Spesial Gadget Terbaru 2026',
    image_url: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1200',
    target_url: 'https://zonanetizen.id',
    duration: 5,
    active: true,
    position: 'popup',
    created_at: new Date().toISOString()
  },
  {
    id: 'ad222222-2222-2222-2222-222222222222',
    title: 'Iklan Banner Atas - Layanan Cloud Terpercaya',
    image_url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1200',
    target_url: 'https://zonanetizen.id',
    duration: 0,
    active: true,
    position: 'home_top',
    created_at: new Date().toISOString()
  },
  {
    id: 'ad333333-3333-3333-3333-333333333333',
    title: 'Kemitraan UMKM Naik Kelas - Daftar Sekarang',
    image_url: 'https://images.unsplash.com/photo-1542744094-3a31b272c490?auto=format&fit=crop&q=80&w=1200',
    target_url: 'https://zonanetizen.id',
    duration: 0,
    active: true,
    position: 'home_middle',
    created_at: new Date().toISOString()
  },
  {
    id: 'ad444444-4444-4444-4444-444444444444',
    title: 'Diskon Tiket Konser & Festival Musik',
    image_url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=800',
    target_url: 'https://zonanetizen.id',
    duration: 0,
    active: true,
    position: 'sidebar',
    created_at: new Date().toISOString()
  }
];

let memoryAds = [...INITIAL_ADS];

export async function getActiveAds(): Promise<Ad[]> {
  try {
    const { data, error } = await supabase
      .from('ads')
      .select('*')
      .eq('active', true);

    if (error || !data || data.length === 0) {
      return memoryAds.filter(a => a.active);
    }
    return data as Ad[];
  } catch (err) {
    return memoryAds.filter(a => a.active);
  }
}

export async function getAdsByPosition(position: AdPosition): Promise<Ad[]> {
  try {
    const { data, error } = await supabase
      .from('ads')
      .select('*')
      .eq('active', true)
      .eq('position', position);

    if (error || !data || data.length === 0) {
      return memoryAds.filter(a => a.active && a.position === position);
    }
    return data as Ad[];
  } catch (err) {
    return memoryAds.filter(a => a.active && a.position === position);
  }
}

export async function getAllAdsAdmin(): Promise<Ad[]> {
  try {
    const { data, error } = await supabase
      .from('ads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return memoryAds;
    }
    return data as Ad[];
  } catch (err) {
    return memoryAds;
  }
}

export async function createAd(ad: Omit<Ad, 'id' | 'created_at' | 'updated_at'>): Promise<Ad> {
  try {
    const { data, error } = await supabase
      .from('ads')
      .insert([ad])
      .select()
      .single();

    if (error) {
      const created: Ad = {
        ...ad,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      memoryAds.unshift(created);
      return created;
    }
    return data as Ad;
  } catch (err) {
    const created: Ad = {
      ...ad,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    memoryAds.unshift(created);
    return created;
  }
}

export async function updateAd(id: string, ad: Partial<Ad>): Promise<Ad | null> {
  try {
    const { data, error } = await supabase
      .from('ads')
      .update(ad)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      const idx = memoryAds.findIndex(a => a.id === id);
      if (idx !== -1) {
        memoryAds[idx] = { ...memoryAds[idx], ...ad, updated_at: new Date().toISOString() };
        return memoryAds[idx];
      }
      return null;
    }
    return data as Ad;
  } catch (err) {
    const idx = memoryAds.findIndex(a => a.id === id);
    if (idx !== -1) {
      memoryAds[idx] = { ...memoryAds[idx], ...ad, updated_at: new Date().toISOString() };
      return memoryAds[idx];
    }
    return null;
  }
}

export async function deleteAd(id: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('ads')
      .delete()
      .eq('id', id);

    if (error) {
      memoryAds = memoryAds.filter(a => a.id !== id);
      return true;
    }
    return true;
  } catch (err) {
    memoryAds = memoryAds.filter(a => a.id !== id);
    return true;
  }
}

export async function getActiveAdByPosition(position: AdPosition | string): Promise<Ad | null> {
  const ads = await getAdsByPosition(position as AdPosition);
  return ads.length > 0 ? ads[0] : null;
}

export async function toggleAdActive(id: string, active: boolean): Promise<boolean> {
  const updated = await updateAd(id, { active });
  return Boolean(updated);
}
