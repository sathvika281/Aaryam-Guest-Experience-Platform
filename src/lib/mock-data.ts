import { Room, MenuItem, Category, Order, ServiceRequest } from '@/types'

export const mockRooms: Room[] = [
  { id: 'r1', room_number: '101', room_type: 'Deluxe Room', floor: 1, is_occupied: true, guest_name: 'Arjun Sharma', check_in: '2026-05-30', check_out: '2026-06-02' },
  { id: 'r2', room_number: '102', room_type: 'Deluxe Room', floor: 1, is_occupied: true, guest_name: 'Priya Nair', check_in: '2026-05-31', check_out: '2026-06-03' },
  { id: 'r3', room_number: '201', room_type: 'Premium Cottage', floor: 2, is_occupied: true, guest_name: 'Vikram & Family', check_in: '2026-05-29', check_out: '2026-06-01' },
  { id: 'r4', room_number: '202', room_type: 'Premium Cottage', floor: 2, is_occupied: false },
  { id: 'r5', room_number: '301', room_type: 'Suite', floor: 3, is_occupied: true, guest_name: 'Rahul & Anjali', check_in: '2026-05-31', check_out: '2026-06-04' },
  { id: 'r6', room_number: '302', room_type: 'Suite', floor: 3, is_occupied: false },
  { id: 'r7', room_number: '401', room_type: 'Forest View Villa', floor: 4, is_occupied: true, guest_name: 'Deepak Menon', check_in: '2026-05-28', check_out: '2026-06-02' },
  { id: 'r8', room_number: '402', room_type: 'Forest View Villa', floor: 4, is_occupied: false },
]

export const mockCategories: Category[] = [
  { id: 'c1', name: 'Breakfast', emoji: '🌅', display_order: 1 },
  { id: 'c2', name: 'Lunch', emoji: '🍱', display_order: 2 },
  { id: 'c3', name: 'Dinner', emoji: '🍽️', display_order: 3 },
  { id: 'c4', name: 'Beverages', emoji: '☕', display_order: 4 },
  { id: 'c5', name: 'Desserts', emoji: '🍮', display_order: 5 },
  { id: 'c6', name: 'Local Specialities', emoji: '🌿', display_order: 6 },
  { id: 'c7', name: 'Snacks', emoji: '🥪', display_order: 7 },
]

export const mockMenuItems: MenuItem[] = [
  // Breakfast
  { id: 'm1', category_id: 'c1', name: 'Aaryam Special Breakfast Platter', description: 'Idli, Vada, Dosa with sambar and three chutneys — the classic South Indian morning', price: 280, image_url: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400', prep_time_minutes: 20, is_veg: true, is_available: true, is_popular: true, is_chefs_special: true, tags: ['bestseller'] },
  { id: 'm2', category_id: 'c1', name: 'Masala Omelette & Toast', description: 'Three-egg omelette with onions, tomatoes, green chilli & herbs, served with buttered toast', price: 200, image_url: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400', prep_time_minutes: 15, is_veg: false, is_available: true, is_popular: false, is_chefs_special: false, tags: [] },
  { id: 'm3', category_id: 'c1', name: 'Fruit Bowl & Yogurt', description: 'Seasonal fresh fruits with hung curd, honey drizzle and granola', price: 180, image_url: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=400', prep_time_minutes: 10, is_veg: true, is_available: true, is_popular: false, is_chefs_special: false, tags: ['healthy'] },
  { id: 'm4', category_id: 'c1', name: 'Poha & Upma Combo', description: 'Flattened rice tempered with mustard seeds and lemon, paired with creamy upma', price: 160, image_url: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400', prep_time_minutes: 15, is_veg: true, is_available: true, is_popular: true, is_chefs_special: false, tags: [] },

  // Lunch
  { id: 'm5', category_id: 'c2', name: 'Thali of the Day', description: 'Chef\'s curated regional thali with dal, sabzi, rice, roti, raita and pickle', price: 350, image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400', prep_time_minutes: 25, is_veg: true, is_available: true, is_popular: true, is_chefs_special: true, tags: ['bestseller', 'seasonal'] },
  { id: 'm6', category_id: 'c2', name: 'Chicken Biryani', description: 'Slow-cooked dum biryani with tender chicken, saffron rice, fried onions and mint raita', price: 420, image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400', prep_time_minutes: 30, is_veg: false, is_available: true, is_popular: true, is_chefs_special: false, tags: ['bestseller'] },
  { id: 'm7', category_id: 'c2', name: 'Paneer Butter Masala + Naan', description: 'Cottage cheese in rich tomato-butter gravy served with two soft naans', price: 320, image_url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400', prep_time_minutes: 20, is_veg: true, is_available: true, is_popular: false, is_chefs_special: false, tags: [] },

  // Dinner
  { id: 'm8', category_id: 'c3', name: 'Grilled Chicken with Forest Herbs', description: 'Half chicken marinated in local forest herbs, grilled over charcoal with seasonal salad', price: 480, image_url: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400', prep_time_minutes: 35, is_veg: false, is_available: true, is_popular: true, is_chefs_special: true, tags: ['chef-special'] },
  { id: 'm9', category_id: 'c3', name: 'Dal Makhani & Jeera Rice', description: 'Overnight-cooked black lentils in buttery tomato gravy with cumin-infused basmati rice', price: 280, image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400', prep_time_minutes: 20, is_veg: true, is_available: true, is_popular: false, is_chefs_special: false, tags: [] },
  { id: 'm10', category_id: 'c3', name: 'Fish Curry & Rice', description: 'Local catch in coconut-tamarind curry, served with steamed Kerala red rice', price: 380, image_url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400', prep_time_minutes: 25, is_veg: false, is_available: true, is_popular: true, is_chefs_special: false, tags: ['local'] },

  // Beverages
  { id: 'm11', category_id: 'c4', name: 'Masala Chai', description: 'Freshly brewed spiced tea with ginger, cardamom and cinnamon', price: 60, image_url: 'https://images.unsplash.com/photo-1567922045116-2a00fae2ed03?w=400', prep_time_minutes: 5, is_veg: true, is_available: true, is_popular: true, is_chefs_special: false, tags: [] },
  { id: 'm12', category_id: 'c4', name: 'Fresh Coconut Water', description: 'Chilled coconut water served in the shell with a fresh straw', price: 80, image_url: 'https://images.unsplash.com/photo-1550461716-dbf266b2a8a7?w=400', prep_time_minutes: 3, is_veg: true, is_available: true, is_popular: true, is_chefs_special: false, tags: ['healthy', 'local'] },
  { id: 'm13', category_id: 'c4', name: 'Filter Coffee', description: 'South Indian drip coffee with frothy milk — made fresh to order', price: 70, image_url: 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=400', prep_time_minutes: 8, is_veg: true, is_available: true, is_popular: false, is_chefs_special: false, tags: [] },
  { id: 'm14', category_id: 'c4', name: 'Mango Lassi', description: 'Thick Alphonso mango blended with chilled curd and a hint of cardamom', price: 120, image_url: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400', prep_time_minutes: 7, is_veg: true, is_available: true, is_popular: true, is_chefs_special: false, tags: ['seasonal'] },

  // Desserts
  { id: 'm15', category_id: 'c5', name: 'Gulab Jamun (2 pcs)', description: 'Soft milk-solid dumplings soaked in rose-cardamom syrup, served warm', price: 120, image_url: 'https://images.unsplash.com/photo-1601303516534-bf4c33e08ffc?w=400', prep_time_minutes: 10, is_veg: true, is_available: true, is_popular: true, is_chefs_special: false, tags: [] },
  { id: 'm16', category_id: 'c5', name: 'Payasam', description: 'Kerala-style vermicelli kheer cooked in coconut milk with cashews and raisins', price: 150, image_url: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400', prep_time_minutes: 15, is_veg: true, is_available: true, is_popular: false, is_chefs_special: true, tags: ['local', 'chef-special'] },

  // Local Specialities
  { id: 'm17', category_id: 'c6', name: 'Kerala Prawn Roast', description: 'Tiger prawns dry-roasted with shallots, coconut slices and regional spice blend', price: 520, image_url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400', prep_time_minutes: 30, is_veg: false, is_available: true, is_popular: true, is_chefs_special: true, tags: ['local', 'bestseller'] },
  { id: 'm18', category_id: 'c6', name: 'Bamboo Shoot Curry', description: 'Tender bamboo shoots slow-cooked in forest spices — a rare tribal recipe', price: 280, image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400', prep_time_minutes: 35, is_veg: true, is_available: true, is_popular: false, is_chefs_special: true, tags: ['local', 'rare'] },

  // Snacks
  { id: 'm19', category_id: 'c7', name: 'Samosa Chaat (4 pcs)', description: 'Crispy samosas crushed and topped with chole, yogurt, tamarind chutney and sev', price: 160, image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400', prep_time_minutes: 12, is_veg: true, is_available: true, is_popular: true, is_chefs_special: false, tags: [] },
  { id: 'm20', category_id: 'c7', name: 'Chicken Tikka Bites', description: 'Bite-sized grilled chicken tikka with mint chutney and pickled onions', price: 280, image_url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400', prep_time_minutes: 20, is_veg: false, is_available: true, is_popular: true, is_chefs_special: false, tags: ['bestseller'] },
]

export const mockOrders: Order[] = [
  {
    id: 'o1', room_id: 'r1', room_number: '101', guest_name: 'Arjun Sharma',
    items: [
      { id: 'oi1', order_id: 'o1', menu_item_id: 'm6', quantity: 1, unit_price: 420, menu_item: mockMenuItems[5] },
      { id: 'oi2', order_id: 'o1', menu_item_id: 'm14', quantity: 2, unit_price: 120, menu_item: mockMenuItems[13] },
    ],
    total_amount: 660, status: 'preparing', created_at: new Date(Date.now() - 15 * 60000).toISOString(), updated_at: new Date(Date.now() - 5 * 60000).toISOString(), estimated_delivery_minutes: 15,
  },
  {
    id: 'o2', room_id: 'r2', room_number: '102', guest_name: 'Priya Nair',
    items: [
      { id: 'oi3', order_id: 'o2', menu_item_id: 'm1', quantity: 1, unit_price: 280, menu_item: mockMenuItems[0] },
      { id: 'oi4', order_id: 'o2', menu_item_id: 'm11', quantity: 2, unit_price: 60, menu_item: mockMenuItems[10] },
    ],
    total_amount: 400, status: 'received', created_at: new Date(Date.now() - 5 * 60000).toISOString(), updated_at: new Date(Date.now() - 1 * 60000).toISOString(), estimated_delivery_minutes: 25,
  },
  {
    id: 'o3', room_id: 'r3', room_number: '201', guest_name: 'Vikram & Family',
    items: [
      { id: 'oi5', order_id: 'o3', menu_item_id: 'm8', quantity: 2, unit_price: 480, menu_item: mockMenuItems[7] },
      { id: 'oi6', order_id: 'o3', menu_item_id: 'm15', quantity: 4, unit_price: 120, menu_item: mockMenuItems[14] },
    ],
    total_amount: 1440, status: 'ready', created_at: new Date(Date.now() - 40 * 60000).toISOString(), updated_at: new Date(Date.now() - 2 * 60000).toISOString(), estimated_delivery_minutes: 5,
  },
  {
    id: 'o4', room_id: 'r5', room_number: '301', guest_name: 'Rahul & Anjali',
    items: [
      { id: 'oi7', order_id: 'o4', menu_item_id: 'm17', quantity: 1, unit_price: 520, menu_item: mockMenuItems[16] },
      { id: 'oi8', order_id: 'o4', menu_item_id: 'm10', quantity: 1, unit_price: 380, menu_item: mockMenuItems[9] },
    ],
    total_amount: 900, status: 'delivered', created_at: new Date(Date.now() - 90 * 60000).toISOString(), updated_at: new Date(Date.now() - 30 * 60000).toISOString(),
  },
  {
    id: 'o5', room_id: 'r7', room_number: '401', guest_name: 'Deepak Menon',
    items: [
      { id: 'oi9', order_id: 'o5', menu_item_id: 'm5', quantity: 1, unit_price: 350, menu_item: mockMenuItems[4] },
      { id: 'oi10', order_id: 'o5', menu_item_id: 'm12', quantity: 1, unit_price: 80, menu_item: mockMenuItems[11] },
    ],
    total_amount: 430, status: 'accepted', created_at: new Date(Date.now() - 10 * 60000).toISOString(), updated_at: new Date(Date.now() - 3 * 60000).toISOString(), estimated_delivery_minutes: 20,
  },
]

export const mockServiceRequests: ServiceRequest[] = [
  { id: 's1', room_id: 'r1', room_number: '101', request_type: 'extra_towels', notes: 'Need 2 more bath towels', status: 'pending', created_at: new Date(Date.now() - 20 * 60000).toISOString(), updated_at: new Date().toISOString() },
  { id: 's2', room_id: 'r3', room_number: '201', request_type: 'room_cleaning', notes: 'Please clean around 3 PM', status: 'in_progress', created_at: new Date(Date.now() - 60 * 60000).toISOString(), updated_at: new Date(Date.now() - 10 * 60000).toISOString() },
  { id: 's3', room_id: 'r5', room_number: '301', request_type: 'wake_up_call', notes: '6:30 AM tomorrow', status: 'pending', created_at: new Date(Date.now() - 5 * 60000).toISOString(), updated_at: new Date().toISOString() },
  { id: 's4', room_id: 'r7', room_number: '401', request_type: 'maintenance', notes: 'AC remote not working', status: 'pending', created_at: new Date(Date.now() - 45 * 60000).toISOString(), updated_at: new Date().toISOString() },
]
