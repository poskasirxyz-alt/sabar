export type ArticleStatus = 'draft' | 'published' | 'archived';

export type AdPosition = 
  | 'popup' 
  | 'home_top' 
  | 'home_middle' 
  | 'article_top' 
  | 'article_bottom' 
  | 'sidebar';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
  order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  image_url?: string;
  category_id?: string;
  category?: Category;
  author_name?: string;
  status: ArticleStatus;
  published_at?: string;
  is_featured: boolean;
  is_breaking: boolean;
  is_trending: boolean;
  views: number;
  tags?: string[];
  meta_title?: string;
  meta_description?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Ad {
  id: string;
  title: string;
  image_url: string;
  target_url?: string;
  code?: string;
  duration?: number; // in seconds
  active: boolean;
  position: AdPosition;
  created_at?: string;
  updated_at?: string;
}

export type AdPlacement = Ad;

export interface SiteSettings {
  id?: string;
  site_name: string;
  site_description?: string;
  logo_url?: string;
  favicon_url?: string;
  contact_email?: string;
  facebook_url?: string;
  instagram_url?: string;
  youtube_url?: string;
  tiktok_url?: string;
  telegram_url?: string;
  whatsapp_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface AdminProfile {
  id: string;
  user_id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor';
  created_at?: string;
  updated_at?: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
