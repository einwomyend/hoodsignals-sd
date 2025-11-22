-- Supabase Database Schema for Unified Shopping App
-- Run this in your Supabase SQL editor

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  preferences JSONB DEFAULT '{"notificationMethods":["email"],"alertThreshold":10,"categories":[],"maxDistance":10}',
  subscription_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Products table
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  brand TEXT,
  category TEXT NOT NULL,
  subcategory TEXT,
  barcode TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Stores table
CREATE TABLE IF NOT EXISTS public.stores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  chain TEXT CHECK (chain IN ('walmart', 'kroger', 'target', 'costco', 'safeway', 'other')),
  address TEXT,
  lat DECIMAL(10, 8),
  lng DECIMAL(11, 8),
  hours TEXT,
  phone TEXT,
  website TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Price alerts table
CREATE TABLE IF NOT EXISTS public.price_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users NOT NULL,
  product_id UUID REFERENCES public.products NOT NULL,
  target_price DECIMAL(10, 2) NOT NULL,
  current_price DECIMAL(10, 2),
  store TEXT,
  is_active BOOLEAN DEFAULT true,
  notification_method TEXT CHECK (notification_method IN ('email', 'sms', 'push', 'in-app')),
  last_notified TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Shopping lists table
CREATE TABLE IF NOT EXISTS public.shopping_lists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users NOT NULL,
  name TEXT NOT NULL,
  items JSONB DEFAULT '[]',
  total_estimate DECIMAL(10, 2),
  is_template BOOLEAN DEFAULT false,
  share_token TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Price history table
CREATE TABLE IF NOT EXISTS public.price_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES public.products NOT NULL,
  store_id UUID REFERENCES public.stores NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subscriptions table
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users UNIQUE NOT NULL,
  plan TEXT CHECK (plan IN ('free', 'basic', 'premium')) DEFAULT 'free',
  status TEXT CHECK (status IN ('active', 'cancelled', 'expired')) DEFAULT 'active',
  start_date TIMESTAMPTZ DEFAULT NOW(),
  end_date TIMESTAMPTZ,
  features JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_price_alerts_user_id ON public.price_alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_price_alerts_product_id ON public.price_alerts(product_id);
CREATE INDEX IF NOT EXISTS idx_shopping_lists_user_id ON public.shopping_lists(user_id);
CREATE INDEX IF NOT EXISTS idx_shopping_lists_share_token ON public.shopping_lists(share_token);
CREATE INDEX IF NOT EXISTS idx_price_history_product_id ON public.price_history(product_id);
CREATE INDEX IF NOT EXISTS idx_price_history_store_id ON public.price_history(store_id);
CREATE INDEX IF NOT EXISTS idx_price_history_recorded_at ON public.price_history(recorded_at DESC);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.price_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shopping_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view own profile" ON public.users
  FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can manage own alerts" ON public.price_alerts
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own lists" ON public.shopping_lists
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view shared lists" ON public.shopping_lists
  FOR SELECT USING (share_token IS NOT NULL);

CREATE POLICY "Users can view own subscription" ON public.subscriptions
  FOR ALL USING (auth.uid() = user_id);

-- Create functions for updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON public.products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_price_alerts_updated_at BEFORE UPDATE ON public.price_alerts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_shopping_lists_updated_at BEFORE UPDATE ON public.shopping_lists
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscriptions_updated_at BEFORE UPDATE ON public.subscriptions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert demo data for stores (optional)
INSERT INTO public.stores (name, chain, address, lat, lng, hours, phone)
VALUES 
  ('Walmart Supercenter', 'walmart', '123 Main St, San Diego, CA 92101', 32.7157, -117.1611, '6am - 11pm', '(619) 555-0123'),
  ('Kroger', 'kroger', '456 Market St, San Diego, CA 92102', 32.7357, -117.1511, '7am - 10pm', '(619) 555-0456'),
  ('Target', 'target', '789 Shopping Blvd, San Diego, CA 92103', 32.7257, -117.1411, '8am - 10pm', '(619) 555-0789'),
  ('Costco', 'costco', '321 Bulk Ave, San Diego, CA 92104', 32.7457, -117.1311, '10am - 8:30pm', '(619) 555-0321'),
  ('Safeway', 'safeway', '654 Grocery Ln, San Diego, CA 92105', 32.7057, -117.1211, '6am - 12am', '(619) 555-0654')
ON CONFLICT DO NOTHING;

-- Create demo user (password: demo123456)
-- Note: This should only be used in development
-- INSERT INTO auth.users (email, encrypted_password, email_confirmed_at, created_at, updated_at)
-- VALUES ('demo@example.com', crypt('demo123456', gen_salt('bf')), NOW(), NOW(), NOW())
-- ON CONFLICT (email) DO NOTHING;
