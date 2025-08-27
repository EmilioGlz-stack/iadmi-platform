import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database
export interface Profile {
  id: string
  user_id: string
  full_name?: string
  email?: string
  phone?: string
  company?: string
  role: string
  avatar_url?: string
  is_admin: boolean
  created_at: string
  updated_at: string
}

export interface Property {
  id: string
  owner_id: string
  name: string
  address: string
  description?: string
  property_type: string
  total_units: number
  amenities: string[]
  images: string[]
  monthly_rent?: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface PropertyAdminData {
  id: string
  property_id: string
  host_name: string
  host_email: string
  host_phone?: string
  emergency_contact_name?: string
  emergency_contact_phone?: string
  check_in_instructions?: string
  check_out_instructions?: string
  wifi_password?: string
  local_recommendations: Record<string, any>
  house_rules?: string
  amenities_details: Record<string, any>
  qr_code_url?: string
  chatgpt_prompt?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface SpaceType {
  id: string
  name: string
  icon?: string
  capacity_range: string
  base_price: number
  description?: string
  equipment_list: Array<{
    name: string
    price: number
    icon: string
  }>
  created_at: string
}

export interface PremiumProperty {
  id: string
  name: string
  city: string
  state: string
  price: number
  bedrooms?: number
  bathrooms?: number
  square_meters?: number
  description?: string
  amenities: string[]
  images: string[]
  location_zone: string
  investment_yield: number
  is_premium: boolean
  created_at: string
}