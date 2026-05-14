import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/971500000000?text=I%20would%20like%20a%20private%20CAELVORN%20ESTATES%20consultation."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-cyan/35 bg-cyan/15 text-2xl text-cyan shadow-cyan backdrop-blur-xl transition hover:bg-cyan/25"
      aria-label="Contact CAELVORN ESTATES on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}
