import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mzaqfzyjohcotldtbvjt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im16YXFmenlqb2hjb3RsZHRidmp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1NjY5NzgsImV4cCI6MjA3NjE0Mjk3OH0.Z6-s4QRv3p8dI9zmx0V7xhAii2fdjz46l5dojg4gWSA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Product type matching the database schema
export interface Product {
  id: string;
  name: string;
  category: string;
  image_url: string | null;
  description: string | null;
  features: string[] | null;
  sizes: string[] | null;
  is_featured: boolean;
  quantity_litres: number;
  price: number | null;
  created_at: string;
  updated_at: string;
}

// Product input type for creating/updating products
export interface ProductInput {
  name: string;
  category: string;
  image_url?: string | null;
  description?: string | null;
  features?: string[] | null;
  sizes?: string[] | null;
  is_featured?: boolean;
  quantity_litres?: number;
  price?: number | null;
}

// Upload image to Supabase storage (only jpg, jpeg, png)
export async function uploadProductImage(file: File): Promise<string | null> {
  try {
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(file.type.toLowerCase())) {
      console.error('Invalid file type. Only JPG, JPEG, and PNG are allowed.');
      return null;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      console.error('File size too large. Maximum size is 5MB.');
      return null;
    }

    const fileExt = file.name.split('.').pop()?.toLowerCase();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { data, error } = await supabase.storage
      .from('product-images')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
        contentType: file.type
      });

    if (error) {
      console.error('Error uploading image:', error);
      return null;
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('product-images')
      .getPublicUrl(data.path);

    return publicUrl;
  } catch (error) {
    console.error('Error in uploadProductImage:', error);
    return null;
  }
}

// Delete image from Supabase storage
export async function deleteProductImage(imageUrl: string): Promise<boolean> {
  try {
    // Extract the file path from the URL
    const urlParts = imageUrl.split('/product-images/');
    if (urlParts.length < 2) return false;
    
    const filePath = urlParts[1];

    const { error } = await supabase.storage
      .from('product-images')
      .remove([filePath]);

    if (error) {
      console.error('Error deleting image:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error in deleteProductImage:', error);
    return false;
  }
}

// Fetch all products
export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error);
    return [];
  }

  return data || [];
}

// Fetch featured products
export async function fetchFeaturedProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_featured', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching featured products:', error);
    return [];
  }

  return data || [];
}

// Fetch products by category
export async function fetchProductsByCategory(category: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category', category)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products by category:', error);
    return [];
  }

  return data || [];
}

// Fetch single product by ID
export async function fetchProductById(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching product:', error);
    return null;
  }

  return data;
}

// Create a new product
export async function createProduct(product: ProductInput): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .insert([product])
    .select()
    .single();

  if (error) {
    console.error('Error creating product:', error);
    return null;
  }

  return data;
}

// Update a product
export async function updateProduct(id: string, product: Partial<ProductInput>): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .update(product)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating product:', error);
    return null;
  }

  return data;
}

// Delete a product
export async function deleteProduct(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting product:', error);
    return false;
  }

  return true;
}

// Get all unique categories
export async function fetchCategories(): Promise<string[]> {
  const { data, error } = await supabase
    .from('products')
    .select('category')
    .order('category');

  if (error) {
    console.error('Error fetching categories:', error);
    return [];
  }

  // Get unique categories
  const uniqueCategories = [...new Set(data.map(item => item.category))];
  return uniqueCategories;
}
