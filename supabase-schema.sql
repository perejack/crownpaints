-- Crown Paints Product Management System
-- Execute this SQL in your Supabase SQL Editor

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  image_url TEXT,
  description TEXT,
  features TEXT[], -- Array of feature strings
  sizes TEXT[], -- Array of size strings
  is_featured BOOLEAN DEFAULT false,
  quantity_litres DECIMAL(10, 2) DEFAULT 0, -- Quantity in litres
  price DECIMAL(10, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on category for faster queries
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);

-- Create an index on is_featured for faster featured product queries
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured);

-- Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access to products
CREATE POLICY "Allow public read access to products"
  ON products
  FOR SELECT
  TO public
  USING (true);

-- Create policy to allow authenticated users to insert products
CREATE POLICY "Allow authenticated insert access to products"
  ON products
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create policy to allow authenticated users to update products
CREATE POLICY "Allow authenticated update access to products"
  ON products
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create policy to allow authenticated users to delete products
CREATE POLICY "Allow authenticated delete access to products"
  ON products
  FOR DELETE
  TO authenticated
  USING (true);

-- For development/testing: Allow anonymous users to perform all operations
-- WARNING: Remove these policies in production and implement proper authentication
CREATE POLICY "Allow anon insert access to products"
  ON products
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anon update access to products"
  ON products
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow anon delete access to products"
  ON products
  FOR DELETE
  TO anon
  USING (true);

-- Create a function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create a trigger to call the function before each update
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policies for product images
CREATE POLICY "Allow public read access to product images"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'product-images');

CREATE POLICY "Allow authenticated upload to product images"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "Allow anon upload to product images"
  ON storage.objects
  FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "Allow authenticated update to product images"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'product-images');

CREATE POLICY "Allow anon update to product images"
  ON storage.objects
  FOR UPDATE
  TO anon
  USING (bucket_id = 'product-images');

CREATE POLICY "Allow authenticated delete from product images"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'product-images');

CREATE POLICY "Allow anon delete from product images"
  ON storage.objects
  FOR DELETE
  TO anon
  USING (bucket_id = 'product-images');

-- Optional: Insert sample data (you can remove this if you want to start fresh)
-- INSERT INTO products (name, category, description, features, sizes, is_featured, quantity, price)
-- VALUES 
--   ('Economy Vesta Emulsion - Brilliant White', 'Interior Paints', 
--    'Premium quality interior emulsion paint with excellent coverage and durability. Perfect for walls and ceilings.',
--    ARRAY['Brilliant white finish', 'Excellent coverage', 'Easy to apply', 'Fast drying', 'Washable surface'],
--    ARRAY['4L', '10L', '20L'], true, 100, 1500.00);

-- View to get product statistics
CREATE OR REPLACE VIEW product_stats AS
SELECT 
  category,
  COUNT(*) as product_count,
  SUM(quantity_litres) as total_quantity_litres,
  AVG(price) as avg_price
FROM products
GROUP BY category;

COMMENT ON TABLE products IS 'Stores all product information for Crown Paints';
COMMENT ON COLUMN products.features IS 'Array of product features as text';
COMMENT ON COLUMN products.sizes IS 'Array of available sizes as text';
COMMENT ON COLUMN products.is_featured IS 'Whether the product should be featured on the homepage';
