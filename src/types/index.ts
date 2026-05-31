export type Room = {
  id: string
  room_number: string
  room_type: string
  floor: number
  is_occupied: boolean
  guest_name?: string
  check_in?: string
  check_out?: string
}

export type Category = {
  id: string
  name: string
  emoji: string
  display_order: number
}

export type MenuItem = {
  id: string
  category_id: string
  name: string
  description: string
  price: number
  image_url: string
  prep_time_minutes: number
  is_veg: boolean
  is_available: boolean
  is_popular: boolean
  is_chefs_special: boolean
  tags: string[]
  category?: Category
}

export type CartItem = {
  menu_item: MenuItem
  quantity: number
  special_instructions?: string
}

export type OrderStatus =
  | 'received'
  | 'accepted'
  | 'preparing'
  | 'ready'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'

export type Order = {
  id: string
  room_id: string
  room_number?: string
  guest_name?: string
  items: OrderItem[]
  total_amount: number
  status: OrderStatus
  special_instructions?: string
  created_at: string
  updated_at: string
  estimated_delivery_minutes?: number
  room?: Room
}

export type OrderItem = {
  id: string
  order_id: string
  menu_item_id: string
  menu_item?: MenuItem
  quantity: number
  unit_price: number
  special_instructions?: string
}

export type ServiceRequestType =
  | 'extra_towels'
  | 'laundry_pickup'
  | 'room_cleaning'
  | 'water_bottles'
  | 'extra_pillows'
  | 'wake_up_call'
  | 'maintenance'
  | 'other'

export type ServiceRequestStatus = 'pending' | 'in_progress' | 'completed'

export type ServiceRequest = {
  id: string
  room_id: string
  room_number?: string
  request_type: ServiceRequestType
  notes?: string
  status: ServiceRequestStatus
  created_at: string
  updated_at: string
  room?: Room
}

export type Feedback = {
  id: string
  order_id: string
  room_id: string
  food_rating: number
  service_rating: number
  comments?: string
  created_at: string
}

export type Staff = {
  id: string
  name: string
  email: string
  role: 'reception' | 'kitchen' | 'admin'
}

export type Notification = {
  id: string
  room_id: string
  order_id?: string
  message: string
  type: 'order_update' | 'service_update' | 'general'
  is_read: boolean
  created_at: string
}
