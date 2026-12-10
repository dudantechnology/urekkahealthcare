import { Link } from "react-router-dom";
import { clinic } from "../data";
import Icon from "./Icon";

/** Sticky mobile action bar: call / WhatsApp / directions / book. */
export default function FloatingActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-white/95 backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-4">
        <a
          href={clinic.phoneHref}
          className="flex flex-col items-center gap-1 bg-brand-600 py-2.5 text-[0.7rem] font-bold text-white transition"
        >
          <Icon name="phone" className="h-5 w-5" />
          Call
        </a>
        <a
          href={clinic.whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Urekka Health Care on WhatsApp"
          className="flex flex-col items-center gap-1 py-2.5 text-[0.7rem] font-bold text-ink-700 transition active:bg-ink-50"
        >
          <Icon name="whatsapp" className="h-5 w-5" />
          WhatsApp
        </a>
        <a
          href={clinic.mapLink}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center gap-1 py-2.5 text-[0.7rem] font-bold text-ink-700 transition active:bg-ink-50"
        >
          <Icon name="pin" className="h-5 w-5" />
          Directions
        </a>
        <Link
          to="/book#appointment"
          className="flex flex-col items-center gap-1 py-2.5 text-[0.7rem] font-bold text-ink-700 transition active:bg-ink-50"
        >
          <Icon name="calendar" className="h-5 w-5" />
          Book
        </Link>
      </div>
    </div>
  );
}
