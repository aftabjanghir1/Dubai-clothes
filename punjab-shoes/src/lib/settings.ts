import { connectDB } from './db';
import { StoreSettings } from '@/models';
import { ser } from './utils';

// Facts supplied by the business owner. Everything here is editable in /admin/settings.
export const defaults = {
  businessName: 'Punjab Shoes',
  phone: '0300 6308916',
  whatsapp: '03006308916',
  address: 'Inside Haram Gate, Inner City',
  city: 'Multan, Punjab, Pakistan',
  mapQuery: 'Punjab Shoes, Haram Gate, Inner City, Multan, Pakistan',
  googleBusinessUrl: '',
  googleRating: 4.9,
  googleReviewCount: 9,
  instagram: '', facebook: '', tiktok: '',
  heroImage: '',
  aboutText: '',
  shippingFee: 0,
  freeShippingOver: 0,
  shippingPolicy: '', returnPolicy: '', privacyPolicy: '',
};
export type Settings = typeof defaults;

export async function getSettings(): Promise<Settings> {
  try {
    await connectDB();
    const s = await StoreSettings.findOne({ key: 'main' }).lean();
    return { ...defaults, ...(s ? ser(s) : {}) };
  } catch {
    return defaults;
  }
}
