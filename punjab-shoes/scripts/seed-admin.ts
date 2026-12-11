import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { AdminUser } from '../src/models';

async function main() {
  const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD in .env.local');
  if (ADMIN_PASSWORD.length < 10) throw new Error('ADMIN_PASSWORD must be at least 10 characters');
  await mongoose.connect(MONGODB_URI);
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  await AdminUser.findOneAndUpdate({ email: ADMIN_EMAIL.toLowerCase() }, { email: ADMIN_EMAIL.toLowerCase(), passwordHash }, { upsert: true });
  console.log('Admin user ready:', ADMIN_EMAIL);
  await mongoose.disconnect();
}
main().catch((e) => { console.error(e.message); process.exit(1); });
