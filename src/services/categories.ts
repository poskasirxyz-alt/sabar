import { supabase } from '../lib/supabase';
import { Category } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    name: 'Nasional',
    slug: 'nasional',
    description: 'Berita politik, hukum, pemerintahan, dan isu nasional Indonesia terkini',
    image_url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    name: 'Teknologi',
    slug: 'teknologi',
    description: 'Perkembangan AI, gadget, startup, dan inovasi teknologi terbaru',
    image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    name: 'Gaya Hidup',
    slug: 'gaya-hidup',
    description: 'Tips kesehatan, kuliner, travel, fashion, dan tren masa kini',
    image_url: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '44444444-4444-4444-4444-444444444444',
    name: 'Olahraga',
    slug: 'olahraga',
    description: 'Berita sepak bola nasional, bulutangkis, otomotif, dan olahraga dunia',
    image_url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '55555555-5555-5555-5555-555555555555',
    name: 'Hiburan',
    slug: 'hiburan',
    description: 'Kabar selebriti, film, musik, dan fenomena pop culture viral',
    image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '66666666-6666-6666-6666-666666666666',
    name: 'Ekonomi',
    slug: 'ekonomi',
    description: 'Pasar saham, bisnis, keuangan pribadi, UMKM, dan makro ekonomi',
    image_url: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=800'
  }
];

let memoryCategories = [...INITIAL_CATEGORIES];

export async function getCategories(): Promise<Category[]> {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name', { ascending: true });

    if (error || !data || data.length === 0) {
      return memoryCategories;
    }
    return data as Category[];
  } catch (err) {
    console.warn('Supabase query fallback to memory:', err);
    return memoryCategories;
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error || !data) {
      return memoryCategories.find(c => c.slug === slug) || null;
    }
    return data as Category;
  } catch (err) {
    return memoryCategories.find(c => c.slug === slug) || null;
  }
}

export async function createCategory(category: Omit<Category, 'id' | 'created_at' | 'updated_at'>): Promise<Category> {
  try {
    const { data, error } = await supabase
      .from('categories')
      .insert([category])
      .select()
      .single();

    if (error) {
      console.warn('Error inserting category into Supabase, updating local state:', error);
      const newCat: Category = {
        ...category,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      memoryCategories.unshift(newCat);
      return newCat;
    }
    return data as Category;
  } catch (err) {
    const newCat: Category = {
      ...category,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    memoryCategories.unshift(newCat);
    return newCat;
  }
}

export async function updateCategory(id: string, category: Partial<Category>): Promise<Category | null> {
  try {
    const { data, error } = await supabase
      .from('categories')
      .update(category)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      const idx = memoryCategories.findIndex(c => c.id === id);
      if (idx !== -1) {
        memoryCategories[idx] = { ...memoryCategories[idx], ...category, updated_at: new Date().toISOString() };
        return memoryCategories[idx];
      }
      return null;
    }
    return data as Category;
  } catch (err) {
    const idx = memoryCategories.findIndex(c => c.id === id);
    if (idx !== -1) {
      memoryCategories[idx] = { ...memoryCategories[idx], ...category, updated_at: new Date().toISOString() };
      return memoryCategories[idx];
    }
    return null;
  }
}

export async function deleteCategory(id: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('categories')
      .delete()
      .eq('id', id);

    if (error) {
      memoryCategories = memoryCategories.filter(c => c.id !== id);
      return true;
    }
    return true;
  } catch (err) {
    memoryCategories = memoryCategories.filter(c => c.id !== id);
    return true;
  }
}
