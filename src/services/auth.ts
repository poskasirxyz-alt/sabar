import { supabase } from '../lib/supabase';
import { AdminProfile } from '../types';

export async function getCurrentUser() {
  try {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return null;
    }

    return user;
  } catch (err) {
    console.error('getCurrentUser error:', err);
    return null;
  }
}

export async function getAdminProfile(
  userId?: string
): Promise<AdminProfile | null> {
  try {
    const uid = userId || (await getCurrentUser())?.id;

    if (!uid) {
      return null;
    }

    const { data, error } = await supabase
      .from('admin_profiles')
      .select('*')
      .eq('user_id', uid)
      .maybeSingle();

    if (error) {
      console.error('getAdminProfile error:', error);
      return null;
    }

    if (!data) {
      return null;
    }

    // Hanya role admin yang boleh masuk area admin
    if (data.role !== 'admin') {
      return null;
    }

    return data as AdminProfile;
  } catch (err) {
    console.error('getAdminProfile error:', err);
    return null;
  }
}

export async function loginAdmin(
  email: string,
  password: string
): Promise<{
  user: any;
  profile: AdminProfile | null;
  error: string | null;
}> {
  try {
    const cleanEmail = email.trim().toLowerCase();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });

    if (error) {
      return {
        user: null,
        profile: null,
        error: error.message,
      };
    }

    if (!data.user) {
      return {
        user: null,
        profile: null,
        error: 'User tidak ditemukan.',
      };
    }

    // Setelah login, WAJIB cek admin_profiles
    const profile = await getAdminProfile(data.user.id);

    if (!profile || profile.role !== 'admin') {
      // User berhasil login ke Supabase,
      // tetapi bukan admin.
      await supabase.auth.signOut();

      return {
        user: null,
        profile: null,
        error: 'Akun ini tidak memiliki akses administrator.',
      };
    }

    return {
      user: data.user,
      profile,
      error: null,
    };
  } catch (err: any) {
    console.error('loginAdmin error:', err);

    return {
      user: null,
      profile: null,
      error:
        err?.message ||
        'Gagal terhubung ke layanan autentikasi Supabase.',
    };
  }
}

export async function logoutAdmin(): Promise<void> {
  try {
    await supabase.auth.signOut();
  } catch (err) {
    console.error('SignOut error:', err);
  }
}

export function onAuthStateChange(
  callback: (event: string, session: any) => void
) {
  return supabase.auth.onAuthStateChange(callback);
}

export async function checkAdminAuth(): Promise<boolean> {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return false;
    }

    const profile = await getAdminProfile(user.id);

    return Boolean(profile && profile.role === 'admin');
  } catch (err) {
    console.error('checkAdminAuth error:', err);
    return false;
  }
}