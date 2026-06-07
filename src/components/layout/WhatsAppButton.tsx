import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/6281290008800?text=Hi%20ZenithCare%20Prime%2C%20I'd%20like%20to%20book%20an%20appointment"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group"
    >
      <span className="flex items-center gap-2 bg-[#25D366] text-white pl-4 pr-5 py-3 rounded-full font-medium text-sm shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:shadow-[#25D366]/40 hover:scale-105 transition-all duration-300">
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">Chat with us</span>
      </span>
      <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-success animate-ping" />
      <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-success" />
    </a>
  );
}
