import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  { id: 's1', name: 'Paneer Tikka', category: 'Starters', price: 280, isVeg: true, description: 'Marinated cottage cheese grilled in tandoor', spiceLevel: 'Medium' },
  { id: 's2', name: 'Veg Seekh Kebab', category: 'Starters', price: 240, isVeg: true, description: 'Minced vegetables & spices on skewers', spiceLevel: 'Medium' },
  { id: 's3', name: 'Aloo Tikki', category: 'Starters', price: 160, isVeg: true, description: 'Crispy potato patties with chutneys', spiceLevel: 'Mild' },
  { id: 's4', name: 'Chicken Tikka', category: 'Starters', price: 340, isVeg: false, description: 'Tender chicken marinated in spiced yogurt', spiceLevel: 'Medium' },
  { id: 's5', name: 'Mutton Seekh Kebab', category: 'Starters', price: 420, isVeg: false, description: 'Spiced minced lamb on skewers', spiceLevel: 'Hot' },
  { id: 's6', name: 'Fish Amritsari', category: 'Starters', price: 360, isVeg: false, description: 'Crispy fried fish with Amritsari spices', spiceLevel: 'Medium' },

  // Soups
  { id: 'so1', name: 'Tomato Shorba', category: 'Soups', price: 140, isVeg: true, description: 'Spiced Indian tomato broth', spiceLevel: 'Mild' },
  { id: 'so2', name: 'Dal Shorba', category: 'Soups', price: 130, isVeg: true, description: 'Spiced lentil broth with ghee tempering', spiceLevel: 'Mild' },
  { id: 'so3', name: 'Chicken Shorba', category: 'Soups', price: 180, isVeg: false, description: 'Clear spiced chicken broth', spiceLevel: 'Mild' },
  { id: 'so4', name: 'Mulligatawny', category: 'Soups', price: 170, isVeg: false, description: 'Classic Anglo-Indian spiced soup', spiceLevel: 'Medium' },

  // Main Course (Veg)
  { id: 'mv1', name: 'Paneer Butter Masala', category: 'Main Course (Veg)', price: 320, isVeg: true, description: 'Cottage cheese in rich tomato-butter sauce', spiceLevel: 'Mild' },
  { id: 'mv2', name: 'Dal Makhani', category: 'Main Course (Veg)', price: 270, isVeg: true, description: 'Slow-cooked black lentils in butter & cream', spiceLevel: 'Mild' },
  { id: 'mv3', name: 'Palak Paneer', category: 'Main Course (Veg)', price: 300, isVeg: true, description: 'Cottage cheese in creamy spinach gravy', spiceLevel: 'Mild' },
  { id: 'mv4', name: 'Shahi Paneer', category: 'Main Course (Veg)', price: 330, isVeg: true, description: 'Paneer in royal cashew & cream sauce', spiceLevel: 'Mild' },
  { id: 'mv5', name: 'Kadai Paneer', category: 'Main Course (Veg)', price: 310, isVeg: true, description: 'Paneer cooked with bell peppers & spices', spiceLevel: 'Hot' },
  { id: 'mv6', name: 'Chana Masala', category: 'Main Course (Veg)', price: 240, isVeg: true, description: 'Spiced chickpeas in tangy tomato sauce', spiceLevel: 'Medium' },
  { id: 'mv7', name: 'Aloo Gobi', category: 'Main Course (Veg)', price: 220, isVeg: true, description: 'Potato & cauliflower stir-fry with spices', spiceLevel: 'Medium' },
  { id: 'mv8', name: 'Malai Kofta', category: 'Main Course (Veg)', price: 340, isVeg: true, description: 'Paneer dumplings in creamy tomato sauce', spiceLevel: 'Mild' },

  // Main Course (Non-Veg)
  { id: 'mn1', name: 'Butter Chicken', category: 'Main Course (Non-Veg)', price: 400, isVeg: false, description: 'Tender chicken in velvety tomato-butter sauce', spiceLevel: 'Mild' },
  { id: 'mn2', name: 'Chicken Rogan Josh', category: 'Main Course (Non-Veg)', price: 390, isVeg: false, description: 'Kashmiri-style chicken with aromatic spices', spiceLevel: 'Medium' },
  { id: 'mn3', name: 'Chicken Biryani (Gravy)', category: 'Main Course (Non-Veg)', price: 380, isVeg: false, description: 'Chicken in thick Mughlai-style curry', spiceLevel: 'Medium' },
  { id: 'mn4', name: 'Mutton Rogan Josh', category: 'Main Course (Non-Veg)', price: 480, isVeg: false, description: 'Classic Kashmiri lamb curry', spiceLevel: 'Medium' },
  { id: 'mn5', name: 'Lamb Korma', category: 'Main Course (Non-Veg)', price: 500, isVeg: false, description: 'Tender lamb in almond-cream sauce', spiceLevel: 'Mild' },
  { id: 'mn6', name: 'Fish Curry (Goan)', category: 'Main Course (Non-Veg)', price: 420, isVeg: false, description: 'Fresh fish in tangy coconut curry', spiceLevel: 'Hot' },
  { id: 'mn7', name: 'Prawn Masala', category: 'Main Course (Non-Veg)', price: 460, isVeg: false, description: 'Juicy prawns in spiced onion-tomato gravy', spiceLevel: 'Hot' },

  // Breads
  { id: 'b1', name: 'Butter Naan', category: 'Breads', price: 60, isVeg: true, description: 'Soft leavened bread brushed with butter' },
  { id: 'b2', name: 'Garlic Naan', category: 'Breads', price: 70, isVeg: true, description: 'Naan topped with garlic & coriander' },
  { id: 'b3', name: 'Cheese Naan', category: 'Breads', price: 100, isVeg: true, description: 'Naan stuffed with gooey cheese' },
  { id: 'b4', name: 'Stuffed Paratha', category: 'Breads', price: 90, isVeg: true, description: 'Whole wheat bread stuffed with spiced potato' },
  { id: 'b5', name: 'Puri (2 pcs)', category: 'Breads', price: 50, isVeg: true, description: 'Deep-fried whole wheat bread' },
  { id: 'b6', name: 'Tandoori Roti', category: 'Breads', price: 45, isVeg: true, description: 'Whole wheat bread baked in tandoor' },
  { id: 'b7', name: 'Laccha Paratha', category: 'Breads', price: 80, isVeg: true, description: 'Flaky layered whole wheat bread' },

  // Rice & Biryani
  { id: 'r1', name: 'Veg Biryani', category: 'Rice & Biryani', price: 280, isVeg: true, description: 'Fragrant basmati rice with vegetables & spices', spiceLevel: 'Medium' },
  { id: 'r2', name: 'Chicken Biryani', category: 'Rice & Biryani', price: 380, isVeg: false, description: 'Dum-cooked basmati rice with tender chicken', spiceLevel: 'Medium' },
  { id: 'r3', name: 'Mutton Biryani', category: 'Rice & Biryani', price: 460, isVeg: false, description: 'Slow-cooked basmati rice with mutton', spiceLevel: 'Medium' },
  { id: 'r4', name: 'Prawn Biryani', category: 'Rice & Biryani', price: 440, isVeg: false, description: 'Basmati rice cooked with spiced prawns', spiceLevel: 'Hot' },
  { id: 'r5', name: 'Jeera Rice', category: 'Rice & Biryani', price: 160, isVeg: true, description: 'Steamed basmati rice tempered with cumin' },
  { id: 'r6', name: 'Steamed Rice', category: 'Rice & Biryani', price: 120, isVeg: true, description: 'Plain steamed basmati rice' },

  // Desserts
  { id: 'd1', name: 'Gulab Jamun (2 pcs)', category: 'Desserts', price: 120, isVeg: true, description: 'Soft milk dumplings in sugar syrup' },
  { id: 'd2', name: 'Rasmalai (2 pcs)', category: 'Desserts', price: 150, isVeg: true, description: 'Cottage cheese discs in saffron milk' },
  { id: 'd3', name: 'Kheer', category: 'Desserts', price: 140, isVeg: true, description: 'Creamy rice pudding with cardamom & nuts' },
  { id: 'd4', name: 'Gajar Ka Halwa', category: 'Desserts', price: 160, isVeg: true, description: 'Slow-cooked carrot pudding with ghee & nuts' },
  { id: 'd5', name: 'Kulfi (Malai)', category: 'Desserts', price: 130, isVeg: true, description: 'Traditional Indian ice cream with pistachios' },
  { id: 'd6', name: 'Rasgulla (2 pcs)', category: 'Desserts', price: 110, isVeg: true, description: 'Spongy cottage cheese balls in light syrup' },

  // Beverages
  { id: 'bv1', name: 'Mango Lassi', category: 'Beverages', price: 120, isVeg: true, description: 'Chilled yogurt drink with fresh mango' },
  { id: 'bv2', name: 'Sweet Lassi', category: 'Beverages', price: 90, isVeg: true, description: 'Chilled sweetened yogurt drink' },
  { id: 'bv3', name: 'Masala Chaas', category: 'Beverages', price: 80, isVeg: true, description: 'Spiced salted buttermilk' },
  { id: 'bv4', name: 'Masala Chai', category: 'Beverages', price: 60, isVeg: true, description: 'Spiced Indian milk tea' },
  { id: 'bv5', name: 'Fresh Lime Soda', category: 'Beverages', price: 70, isVeg: true, description: 'Lime juice with soda & mint' },
  { id: 'bv6', name: 'Rose Sharbat', category: 'Beverages', price: 80, isVeg: true, description: 'Rose-flavoured chilled drink' },
  { id: 'bv7', name: 'Mineral Water', category: 'Beverages', price: 40, isVeg: true, description: '1 litre bottle' },
];

export const CATEGORIES: MenuItem['category'][] = [
  'Starters',
  'Soups',
  'Main Course (Veg)',
  'Main Course (Non-Veg)',
  'Breads',
  'Rice & Biryani',
  'Desserts',
  'Beverages',
];
