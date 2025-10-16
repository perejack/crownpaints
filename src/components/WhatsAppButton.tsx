import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hello! I'm interested in Crown Paints products.");
    window.open(`https://wa.me/254752539250?text=${message}`, "_blank");
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="group fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-[#25D366] px-6 py-4 shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-[#20BA5A] hover:shadow-[0_0_50px_rgba(37,211,102,0.5)] md:px-8 md:py-5"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-7 w-7 text-white animate-float md:h-8 md:w-8" />
      <span className="text-base font-semibold text-white md:text-lg">Talk to Us</span>
    </button>
  );
};

export default WhatsAppButton;
