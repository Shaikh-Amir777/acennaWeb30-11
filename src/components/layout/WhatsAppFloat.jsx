import { WHATSAPP_URL } from '../ui/WhatsAppIcon';

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-24 right-6 z-40 group flex items-center">
      <div
        className="hidden sm:block mr-3 px-3 py-1.5 rounded-lg bg-[#0f172a]/95 backdrop-blur-sm text-white text-xs font-medium shadow-lg border border-white/10 whitespace-nowrap opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
        role="tooltip"
      >
        WhatsApp
      </div>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="block rounded-2xl transition-transform duration-200 hover:scale-105 hover:-translate-y-0.5 active:translate-y-0"
      >
        <img
          src="/images/whatsapp-icon.png"
          alt="WhatsApp"
          width="56"
          height="56"
          className="w-13 h-13 sm:w-14 sm:h-14 object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.28)]"
        />
      </a>
    </div>
  );
}
