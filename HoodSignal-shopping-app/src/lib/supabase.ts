import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Some features may not work.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});

// Database types (these would normally be generated from your Supabase schema)
export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          preferences: any;
          subscription_id?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['users']['Insert']>;
      };
      products: {
        Row: {
          id: string;
          name: string;
          description?: string;
          brand?: string;
          category: string;
          subcategory?: string;
          barcode?: string;
          image_url?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['products']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['products']['Insert']>;
      };
      price_alerts: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          target_price: number;
          store: string;
          is_active: boolean;
          notification_method: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['price_alerts']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['price_alerts']['Insert']>;
      };
      shopping_lists: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          items: any[];
          is_template: boolean;
          share_token?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['shopping_lists']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['shopping_lists']['Insert']>;
      };
      price_history: {
        Row: {
          id: string;
          product_id: string;
          store_id: string;
          price: number;
          recorded_at: string;
        };
        Insert: Omit<Database['public']['Tables']['price_history']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['price_history']['Insert']>;
      };
      stores: {
        Row: {
          id: string;
          name: string;
          chain: string;
          address: string;
          lat: number;
          lng: number;
          hours?: string;
          phone?: string;
          website?: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['stores']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['stores']['Insert']>;
      };
    };
  };
};
