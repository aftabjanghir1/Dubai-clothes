import { MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/utils';

export default function WhatsAppFloat({ phone, name }: { phone: string; name: string }) {
  return (
    <a href={waLink(phone, `Hello ${name}, I would like to ask about your footwear.`)} target="_blank" rel="noopener"
      aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#1f8f4e] text-white shadow-lg transition-transform hover:scale-105">
      <MessageCircle size={26} />
    </a>
  );
}
