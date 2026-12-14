import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Services } from "./components/Services";
import { Masters } from "./components/Masters";
import { Gallery } from "./components/Gallery";
import { About } from "./components/About";
import { Reviews } from "./components/Reviews";
import { Contacts } from "./components/Contacts";
import { Footer } from "./components/Footer";
import { BookingModal } from "./components/BookingModal";

type BookingState = {
  open: boolean;
  serviceId?: string;
  masterId?: string;
};

function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (!element) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

export default function App() {
  const [booking, setBooking] = useState<BookingState>({ open: false });

  const openBooking = (options?: { serviceId?: string; masterId?: string }) => {
    setBooking({ open: true, ...options });
  };

  const closeBooking = () => {
    setBooking((previous) => ({ ...previous, open: false }));
  };

  return (
    <div className="relative min-h-screen bg-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-beige focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-wider focus:text-ink"
      >
        Перейти к содержанию
      </a>

      <Header onBook={() => openBooking()} />

      <main id="main">
        <Hero
          onBook={() => openBooking()}
          onServices={() => scrollToSection("services")}
          onGallery={() => scrollToSection("gallery")}
        />
        <Marquee />
        <Services onBook={(serviceId) => openBooking({ serviceId })} />
        <Masters onBook={(masterId) => openBooking({ masterId })} />
        <Gallery onBook={() => openBooking()} />
        <About />
        <Reviews />
        <Contacts />
      </main>

      <Footer onBook={() => openBooking()} />

      <BookingModal
        open={booking.open}
        initialServiceId={booking.serviceId}
        initialMasterId={booking.masterId}
        onClose={closeBooking}
      />

      <div className="noise" aria-hidden="true" />
    </div>
  );
}
