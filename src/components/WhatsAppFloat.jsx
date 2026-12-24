import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/lib/site';

export function WhatsAppFloat() {
  return (
    <a href={whatsappLink('Hello NR Trade Corporation, I would like to know about your cars.')} target="_blank" rel="noopener noreferrer"
      aria-label="Message us on WhatsApp" className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#157a3c] text-white shadow-lg shadow-black/40 transition-colors hover:bg-[#0f5e2d]">
      <MessageCircle size={26} />
    </a>
  );
}
