export type Field = { name: string; label: string; type: 'text' | 'number' | 'textarea' | 'checkbox' | 'select' | 'category' | 'images' | 'image' | 'sizes' | 'list' | 'specs' | 'date'; options?: string[]; help?: string };
export type Config = { title: string; fields: Field[]; columns: { key: string; label: string }[]; canCreate: boolean; canDelete: boolean };

export const configs: Record<string, Config> = {
  products: {
    title: 'Products', canCreate: true, canDelete: true,
    columns: [{ key: 'name', label: 'Name' }, { key: 'category.name', label: 'Category' }, { key: 'price', label: 'Price (Rs.)' }, { key: 'sizes', label: 'Sizes: stock' }, { key: 'active', label: 'Visible' }],
    fields: [
      { name: 'name', label: 'Product name', type: 'text' }, { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'price', label: 'Price (Rs.)', type: 'number' }, { name: 'category', label: 'Category', type: 'category' },
      { name: 'images', label: 'Photos (first is the main photo)', type: 'images' },
      { name: 'sizes', label: 'Sizes and stock', type: 'sizes', help: 'Format: 40:5, 41:3, 42:0 (size:pairs in stock)' },
      { name: 'colors', label: 'Colours', type: 'list', help: 'Separate with commas, e.g. Black, Brown' },
      { name: 'specifications', label: 'Specifications', type: 'specs', help: 'One per line, e.g. Material: Leather' },
      { name: 'careInstructions', label: 'Care instructions', type: 'textarea' },
      { name: 'featured', label: 'Featured on homepage', type: 'checkbox' }, { name: 'bestSeller', label: 'Best seller', type: 'checkbox' },
      { name: 'newArrival', label: 'New arrival', type: 'checkbox' }, { name: 'active', label: 'Visible in shop', type: 'checkbox' },
    ],
  },
  categories: {
    title: 'Categories', canCreate: true, canDelete: true,
    columns: [{ key: 'name', label: 'Name' }, { key: 'sortOrder', label: 'Order' }, { key: 'active', label: 'Enabled' }],
    fields: [
      { name: 'name', label: 'Category name', type: 'text' }, { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'image', label: 'Cover image', type: 'image' }, { name: 'sortOrder', label: 'Display order (low first)', type: 'number' },
      { name: 'active', label: 'Enabled (disabling hides its products too)', type: 'checkbox' },
    ],
  },
  orders: {
    title: 'Orders', canCreate: false, canDelete: false,
    columns: [{ key: 'trackingId', label: 'Order ID' }, { key: 'customer.name', label: 'Customer' }, { key: 'customer.phone', label: 'Phone' }, { key: 'total', label: 'Total (Rs.)' }, { key: 'status', label: 'Status' }],
    fields: [{ name: 'status', label: 'Status', type: 'select', options: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'] }, { name: 'notes', label: 'Internal notes', type: 'textarea' }],
  },
  customers: {
    title: 'Customers', canCreate: false, canDelete: true,
    columns: [{ key: 'name', label: 'Name' }, { key: 'phone', label: 'Phone' }, { key: 'city', label: 'City' }, { key: 'orderCount', label: 'Orders' }, { key: 'totalSpent', label: 'Spent (Rs.)' }],
    fields: [{ name: 'name', label: 'Name', type: 'text' }, { name: 'city', label: 'City', type: 'text' }, { name: 'address', label: 'Address', type: 'textarea' }],
  },
  reviews: {
    title: 'Customer reviews', canCreate: true, canDelete: true,
    columns: [{ key: 'name', label: 'Name' }, { key: 'rating', label: 'Stars' }, { key: 'comment', label: 'Review' }, { key: 'approved', label: 'Shown on site' }],
    fields: [
      { name: 'name', label: 'Customer name', type: 'text' }, { name: 'rating', label: 'Stars (1-5)', type: 'number' },
      { name: 'comment', label: 'Review text (only add real reviews)', type: 'textarea' }, { name: 'source', label: 'Source (e.g. Google)', type: 'text' },
      { name: 'approved', label: 'Show on website', type: 'checkbox' },
    ],
  },
  coupons: {
    title: 'Coupons', canCreate: true, canDelete: true,
    columns: [{ key: 'code', label: 'Code' }, { key: 'type', label: 'Type' }, { key: 'value', label: 'Value' }, { key: 'used', label: 'Used' }, { key: 'active', label: 'Active' }],
    fields: [
      { name: 'code', label: 'Code', type: 'text' }, { name: 'type', label: 'Type', type: 'select', options: ['percent', 'fixed'] },
      { name: 'value', label: 'Value (% or Rs.)', type: 'number' }, { name: 'minOrder', label: 'Minimum order (Rs.)', type: 'number' },
      { name: 'usageLimit', label: 'Usage limit (0 = unlimited)', type: 'number' }, { name: 'expiresAt', label: 'Expires on', type: 'date' }, { name: 'active', label: 'Active', type: 'checkbox' },
    ],
  },
  inquiries: {
    title: 'Wholesale & contact inquiries', canCreate: false, canDelete: true,
    columns: [{ key: 'name', label: 'Name' }, { key: 'phone', label: 'Phone' }, { key: 'businessName', label: 'Business' }, { key: 'message', label: 'Message' }, { key: 'handled', label: 'Handled' }],
    fields: [{ name: 'handled', label: 'Marked as handled', type: 'checkbox' }],
  },
};
