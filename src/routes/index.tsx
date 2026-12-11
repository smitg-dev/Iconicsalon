import { useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Copy,
  Feather,
  Flower2,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Pause,
  Phone,
  Play,
  Scissors,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import colourAsset from "@/assets/iconic-salon-colour.webp";
import interiorAsset from "@/assets/iconic-salon-interior.webp";
import heroVideoAsset from "@/assets/hero-salon.mp4";
import receptionAsset from "@/assets/iconic-salon-reception.webp";
import stylistAsset from "@/assets/iconic-salon-stylist.webp";
import aboutLilyTl from "@/assets/about-lily-tl.png";
import aboutLilyBr from "@/assets/about-lily-br.png";
import serviceFlatlayAsset from "@/assets/service-flatlay.jpg";
import reviewsLilyAsset from "@/assets/reviews-lily.png";
import reelFourAsset from "@/assets/iconic-reel-owner-04.mp4";
import reelFiveAsset from "@/assets/iconic-reel-owner-05.mp4";
import reelSixAsset from "@/assets/iconic-reel-owner-06.mp4";
import reelSevenAsset from "@/assets/iconic-reel-owner-07.mp4";
import reelEightAsset from "@/assets/iconic-reel-owner-08.mp4";
import galleryOneAsset from "@/assets/iconic-gallery-01.jpg";
import galleryTwoAsset from "@/assets/iconic-gallery-02.jpg";
import galleryThreeAsset from "@/assets/iconic-gallery-03.jpg";
import galleryFourAsset from "@/assets/iconic-gallery-04.jpg";
import galleryFiveAsset from "@/assets/iconic-gallery-05.jpg";
import gallerySixAsset from "@/assets/iconic-gallery-06.jpg";
import gallerySevenAsset from "@/assets/iconic-gallery-07.jpg";
import lilyEngravingAsset from "@/assets/lily-engraving.png";
import roseEngravingAsset from "@/assets/rose-engraving.png";
import { WalkingCrowd } from "@/components/WalkingCrowd";

type ServiceCategory = "hair" | "colour" | "spa" | "skin" | "wax" | "hands" | "bridal";

type ServiceItem = {
  name: string;
  price: string;
  description: string;
};

type ServiceGroup = {
  id: ServiceCategory;
  label: string;
  eyebrow: string;
  description: string;
  services: ServiceItem[];
};

const serviceGroups: ServiceGroup[] = [
  {
    id: "hair",
    label: "Haircut & style",
    eyebrow: "Cut, shape, finish",
    description: "The right shape, a considered consultation, and a finish that feels easy to wear.",
    services: [
      { name: "Normal cut & style", price: "₹500", description: "Custom cut, wash and blow finish · 45 min" },
      { name: "Change of style", price: "₹800", description: "A complete restyle shaped around you · 60 min" },
      { name: "Kids’ haircut", price: "₹350", description: "A comfortable, classic cut for little ones · 30 min" },
      { name: "Kids’ advance cut", price: "₹450", description: "A modern fade or a trend-led style · 35 min" },
      { name: "Styling blow dry", price: "₹400", description: "Polished volume, movement and shine · 30 min" },
      { name: "Ironing", price: "₹500+", description: "A sleek, pin-straight styling finish · 35 min" },
      { name: "Tongs / curls", price: "₹600+", description: "Defined curls and soft, glamorous waves · 45 min" },
      { name: "Hair wash", price: "₹200", description: "A refreshing cleanse and condition · 15 min" },
      { name: "Flex", price: "₹100", description: "A quick styling touch-up · 10 min" },
    ],
  },
  {
    id: "colour",
    label: "Hair colour",
    eyebrow: "Tone, depth, dimension",
    description: "From a subtle refresh to a bigger change, colour starts with a conversation about your hair.",
    services: [
      { name: "Global colour", price: "From ₹1,500", description: "All-over colour chosen for your tone and finish" },
      { name: "Highlights", price: "From ₹2,000", description: "Bright, soft dimension with a tailored placement" },
      { name: "Balayage", price: "By consultation", description: "A blended, lived-in colour with natural movement" },
    ],
  },
  {
    id: "spa",
    label: "Hair spa & rituals",
    eyebrow: "Care for your hair",
    description: "A little time to reset, with a treatment chosen for how your hair feels today.",
    services: [
      { name: "Hair spa & steam", price: "From ₹600", description: "Deep conditioning with a soothing steam ritual" },
      { name: "Warm oil head massage", price: "From ₹500", description: "A restorative scalp and head massage" },
      { name: "Keratin wash", price: "₹350", description: "A smooth, nourishing wash and condition" },
    ],
  },
  {
    id: "skin",
    label: "Clean up & facials",
    eyebrow: "A fresh-faced feeling",
    description: "Gentle skin rituals to leave you feeling refreshed, never rushed.",
    services: [
      { name: "Clean up", price: "From ₹350", description: "A fresh, simple reset for your skin" },
      { name: "Classic facial", price: "From ₹700", description: "A relaxing facial chosen for your skin" },
      { name: "Threading", price: "From ₹70", description: "Neat, precise shaping and clean-up" },
    ],
  },
  {
    id: "wax",
    label: "Waxing & threading",
    eyebrow: "Smooth, clean finish",
    description: "Thoughtful, comfortable grooming with care at every step.",
    services: [
      { name: "Waxing & threading", price: "From ₹70", description: "A smooth finish and precise shaping" },
      { name: "Brazilian & Lipo wax", price: "By consultation", description: "A personal consultation for your preferred service" },
    ],
  },
  {
    id: "hands",
    label: "Hands & feet",
    eyebrow: "A moment for yourself",
    description: "Unwind with a tidy, unhurried manicure or pedicure.",
    services: [
      { name: "Manicure", price: "From ₹500", description: "Shape, care and a polished finish" },
      { name: "Pedicure", price: "From ₹500", description: "A relaxing refresh for tired feet" },
      { name: "Spa pedicure", price: "By consultation", description: "A longer, more indulgent foot-care ritual" },
    ],
  },
  {
    id: "bridal",
    label: "Bridal & occasion",
    eyebrow: "Your moment, your look",
    description: "A personal consultation for the days you want to feel especially like yourself.",
    services: [
      { name: "Bridal / party look", price: "By consultation", description: "A thoughtful look plan for your celebration" },
      { name: "Hair smoothening / keratin", price: "By consultation", description: "A personal consultation for your chosen finish" },
    ],
  },
];

const navigation = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Our approach", href: "#approach" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reels", href: "#reels" },
  { label: "Visit", href: "#booking" },
];

const reelItems = [
  {
    number: "01",
    video: reelFourAsset,
    category: "Haircut",
    title: "Layered cut with face-framing volume",
  },
  {
    number: "02",
    video: reelFiveAsset,
    category: "Colour",
    title: "Soft balayage on long waves",
  },
  {
    number: "03",
    video: reelSixAsset,
    category: "Colour",
    title: "Chocolate brown glow-up",
  },
  {
    number: "04",
    video: reelSevenAsset,
    category: "Salon tour",
    title: "Inside the salon: offers & pedicure",
  },
  {
    number: "05",
    video: reelEightAsset,
    category: "Bardoli town",
    title: "Must-try salon in Bardoli",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Iconic Unisex Salon | Hair, Colour & Beauty" },
      {
        name: "description",
        content:
          "Discover haircuts, styling, colour, hair care and beauty rituals at Iconic Unisex Salon. Find a look that feels like you.",
      },
      { property: "og:title", content: "Iconic Unisex Salon | Hair, Colour & Beauty" },
      {
        property: "og:description",
        content: "Haircuts, colour, care and beauty for every version of you at Iconic Unisex Salon.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function AutoplayReel({ reel }: { reel: { number: string; video: string; poster?: string; category: string; title: string } }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => undefined);
      return;
    }
    video.pause();
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }

  return (
    <figure className="reel-tile" key={reel.number}>
      <video
        ref={videoRef}
        autoPlay
        loop
        playsInline
        preload="metadata"
        muted={isMuted}
        aria-label={`Reel ${reel.number}: ${reel.title}`}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onMouseEnter={(event) => void event.currentTarget.play().catch(() => undefined)}
      >
        <source src={reel.video} type="video/mp4" />
      </video>
      <div className="reel-badges">
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="reel-badge reel-sound-toggle"
          aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
          aria-pressed={!isMuted}
          onClick={toggleMute}
        >
          {isMuted ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
          {isMuted ? "Sound off" : "Sound on"}
        </Button>
      </div>
      <figcaption className="reel-caption">
        <span>{reel.category}</span>
        <h3>{reel.title}</h3>
      </figcaption>
    </figure>
  );
}

function Index() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("hair");
  const [serviceSlideIndex, setServiceSlideIndex] = useState(0);
  const [isServiceCarouselPaused, setIsServiceCarouselPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [heroMuted, setHeroMuted] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const onScroll = () => setHeaderScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const ids = navigation.map((item) => item.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const [selectedService, setSelectedService] = useState("Normal cut & style");
  const [bookingRequest, setBookingRequest] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [mapView, setMapView] = useState<"m" | "k">("k");
  const selectedGroup = serviceGroups.find((group) => group.id === activeCategory);

  const serviceCarouselImages: Record<ServiceCategory, { src: string; alt: string }> = {
    hair: { src: serviceFlatlayAsset, alt: "A white lily, burgundy comb, and precision salon shears" },
    colour: { src: serviceFlatlayAsset, alt: "Tailored hair colour and glossing treatment" },
    spa: { src: serviceFlatlayAsset, alt: "Calm, warm salon ritual tools and lily" },
    skin: { src: serviceFlatlayAsset, alt: "Refreshing skin clean up and facial ritual" },
    wax: { src: serviceFlatlayAsset, alt: "Gentle waxing and threading care" },
    hands: { src: serviceFlatlayAsset, alt: "Manicure and pedicure self-care moment" },
    bridal: { src: serviceFlatlayAsset, alt: "Bridal and occasion hair styling" },
  };

  useEffect(() => {
    if (isServiceCarouselPaused) return;
    const timer = window.setInterval(() => {
      setServiceSlideIndex((prev) => (prev + 1) % serviceGroups.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isServiceCarouselPaused]);

  const activeCarouselGroup = serviceGroups[serviceSlideIndex] ?? serviceGroups[0];
  const allServices = serviceGroups
    .flatMap((group) => group.services)
    .filter((service, index, list) => list.findIndex((item) => item.name === service.name) === index);

  function prepareBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const guestName = String(formData.get("guestName") ?? "").trim();
    const date = String(formData.get("preferredDate") ?? "");
    const time = String(formData.get("preferredTime") ?? "");
    const request = `Hello Iconic Unisex Salon, I’m ${guestName}. I’d like to request ${selectedService} on ${date} in the ${time}. Please let me know if that works.`;
    setBookingRequest(request);
    setCopied(false);
    setCopyError(false);
    window.open(`https://wa.me/917711811818?text=${encodeURIComponent(request)}`, "_blank", "noopener,noreferrer");
  }

  async function copyBookingRequest() {
    try {
      await navigator.clipboard.writeText(bookingRequest);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
      setCopied(false);
    }
  }

  function chooseService(serviceName: string) {
    setSelectedService(serviceName);
  }

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="site-header__inner">
          <div className="flex items-center gap-5">
            <a className="brand-lockup" href="#top" aria-label="Iconic Unisex Salon home">
              <span className="flex flex-col items-start">
                <img src="/iconic-wordmark.png" alt="Iconic" className="h-8 w-auto rounded-sm object-contain" />
                <span className="brand-subtitle mt-0.5">UNISEX SALON</span>
              </span>
            </a>
            <span className="brand-divider hidden md:block" aria-hidden="true" />
          </div>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === item.href ? "is-active" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <Button asChild size="lg" className="header-book-button">
              <a href="#booking">Book a visit <ArrowRight className="h-4 w-4" /></a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu-toggle"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        <nav className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`} aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}<ArrowRight size={16} />
            </a>
          ))}
          <Button asChild className="mobile-nav__book">
            <a href="#booking" onClick={() => setMenuOpen(false)}>Book a visit</a>
          </Button>
        </nav>
      </header>

      <main className="salon-pages">
        <section className="salon-hero salon-panel" aria-labelledby="hero-title">
          <video
            ref={heroVideoRef}
            className="salon-hero__image"
            src={heroVideoAsset}
            autoPlay
            loop
            muted={heroMuted}
            playsInline
          />
          <button
            type="button"
            className="salon-hero__mute"
            aria-label={heroMuted ? "Unmute background video" : "Mute background video"}
            onClick={() => {
              const next = !heroMuted;
              setHeroMuted(next);
              if (heroVideoRef.current) {
                heroVideoRef.current.muted = next;
              }
            }}
          >
            {heroMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            <span>{heroMuted ? "Muted" : "Sound on"}</span>
          </button>
          <div className="salon-hero__content container">
            <h1 id="hero-title">A look that<br />feels like you.</h1>
            <div className="salon-hero__actions">
              <Button asChild size="lg" className="hero-primary-button">
                <a href="#booking">Book a visit <ArrowRight /></a>
              </Button>
              <Button asChild variant="outline" size="lg" className="hero-secondary-button">
                <a href="#services">Explore services</a>
              </Button>
            </div>
            <div className="hero-notes" aria-label="Salon services">
              <span><Scissors size={16} /> Cuts & styling</span>
              <span><Flower2 size={16} /> Colour & care</span>
              <span><Check size={16} /> Unisex, always</span>
            </div>
          </div>
          <a className="hero-scroll-link" href="#about" aria-label="Scroll to about Iconic">
            <span>Scroll to discover</span><span className="hero-scroll-line" />
          </a>
        </section>

        <div className="service-ribbon" aria-label="Salon services">
          <div className="service-ribbon__track">
            {[...serviceGroups, ...serviceGroups].map((group, index) => (
              <span key={`${group.id}-${index}`}><i />{group.label}</span>
            ))}
          </div>
        </div>

        <section id="about" className="about-section section-space salon-panel">
          <img
            src={aboutLilyTl}
            alt=""
            aria-hidden="true"
            className="about-flower about-flower--tl"
            loading="lazy"
          />
          <div className="container relative z-10 about-grid">
            <div className="about-copy">
              <p className="eyebrow"><span /> About Iconic</p>
              <h2>Good hair is personal.<br /><em>So are we.</em></h2>
              <p className="section-lede">
                Iconic is a space to slow down, be listened to, and leave with a look that feels right for you. We bring thoughtful technique to everyday cuts, colour transformations and the little rituals that make a visit feel special.
              </p>
              <p className="about-secondary-copy">
                No one-size-fits-all answers. Just a good consultation, honest recommendations, and care for the person in the chair.
              </p>
              <Button asChild variant="link" className="text-link-button">
                <a href="#approach">A little about our approach <ArrowRight /></a>
              </Button>
              <div className="about-principles">
                <div><span>01</span><p>Listen first</p></div>
                <div><span>02</span><p>Make it personal</p></div>
                <div><span>03</span><p>Finish with care</p></div>
              </div>
            </div>
            <div className="about-mosaic">
              <figure className="about-mosaic__main">
                <img src={receptionAsset} alt="A welcoming salon reception with warm wood details" loading="lazy" />
                <figcaption>Make yourself at home.</figcaption>
              </figure>
              <figure className="about-mosaic__inset">
                <img src={stylistAsset} alt="A stylist carefully shaping a client's hair" loading="lazy" />
              </figure>
              <div className="about-mosaic__seal" aria-label="A space made for you">
                <span>Made for</span><strong>you</strong><Flower2 size={15} />
              </div>
              <img
                src={aboutLilyBr}
                alt=""
                aria-hidden="true"
                className="about-flower about-flower--br"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section id="services" className="services-section section-space salon-panel salon-panel--long">
          <img
            src={aboutLilyTl}
            alt=""
            aria-hidden="true"
            className="services-flower services-flower--top"
            loading="lazy"
          />
          <div className="container relative z-10">
            <div className="section-heading section-heading--row">
              <div>
                <p className="eyebrow"><span /> Services & prices</p>
                <h2>Find your next<br /><em>feel-good ritual.</em></h2>
              </div>
              <p className="section-lede section-heading__aside">
                From a quick tidy-up to a full change of pace, find the service that fits your day.
              </p>
            </div>

            <div className="service-tabs" role="tablist" aria-label="Service categories">
              {serviceGroups.map((group, index) => (
                <Button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === group.id}
                  variant={activeCategory === group.id ? "default" : "ghost"}
                  className={`service-tab ${activeCategory === group.id ? "service-tab--active" : ""}`}
                  onClick={() => {
                    setActiveCategory(group.id);
                    setServiceSlideIndex(index);
                  }}
                >
                  {group.label}
                </Button>
              ))}
            </div>

            <div className="service-content">
              <div className="service-list-wrap" role="tabpanel">
                {selectedGroup ? (
                  <>
                    <div className="service-list-heading">
                      <p className="eyebrow">{selectedGroup.eyebrow}</p>
                      <p>{selectedGroup.description}</p>
                    </div>
                    <div className="service-list">
                      {selectedGroup.services.map((service) => {
                        const [descText, durationText] = service.description.split(" · ");
                        return (
                          <article className="service-row" key={service.name}>
                            <div className="service-row__main">
                              <h3>{service.name}</h3>
                              <p>{descText}</p>
                            </div>
                            <div className="service-row__action">
                              {durationText ? <span className="service-row__duration">{durationText}</span> : null}
                              <strong>{service.price}</strong>
                              <Button
                                asChild
                                variant="ghost"
                                size="sm"
                                className="service-book-link"
                                onClick={() => chooseService(service.name)}
                              >
                                <a
                                  href={`https://wa.me/917711811818?text=${encodeURIComponent(
                                    `Hello Iconic Unisex Salon, I’d like to book *${service.name}* (${service.price} — ${service.description}). Please let me know your available slots.`
                                  )}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  aria-label={`Book ${service.name} on WhatsApp`}
                                >
                                  Book <ArrowRight size={15} />
                                </a>
                              </Button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                    <p className="price-note">Colour and treatment prices vary by hair length and finish. We’ll confirm your price before we begin.</p>
                  </>
                ) : null}
              </div>
              <div className="service-media-stack">
                <figure
                  className="service-photo"
                  onMouseEnter={() => setIsServiceCarouselPaused(true)}
                  onMouseLeave={() => setIsServiceCarouselPaused(false)}
                >
                  <div className="service-carousel__slides">
                    {serviceGroups.map((group, idx) => {
                      const media = serviceCarouselImages[group.id];
                      const isActive = idx === serviceSlideIndex;
                      return (
                        <img
                          key={group.id}
                          src={media.src}
                          alt={media.alt}
                          className={`service-carousel__img ${isActive ? "is-active" : ""}`}
                          loading={idx === 0 ? "eager" : "lazy"}
                        />
                      );
                    })}
                  </div>
                  <figcaption className="service-carousel__overlay">
                    <div className="service-carousel__header">
                      <span className="service-carousel__count">
                        {String(serviceSlideIndex + 1).padStart(2, "0")} / {String(serviceGroups.length).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        className="service-carousel__cat"
                        onClick={() => setActiveCategory(activeCarouselGroup.id)}
                      >
                        {activeCarouselGroup.label}
                      </button>
                    </div>
                    <div className="service-carousel__prices" key={activeCarouselGroup.id}>
                      {activeCarouselGroup.services.slice(0, 4).map((item) => (
                        <div className="service-carousel__price-pill" key={item.name}>
                          <span>{item.name}</span>
                          <strong>{item.price}</strong>
                        </div>
                      ))}
                    </div>
                    <div className="service-carousel__dots" role="tablist" aria-label="Service photo carousel">
                      {serviceGroups.map((group, idx) => (
                        <button
                          key={group.id}
                          type="button"
                          aria-label={`Show ${group.label}`}
                          className={`service-carousel__dot ${idx === serviceSlideIndex ? "is-active" : ""}`}
                          onClick={() => {
                            setServiceSlideIndex(idx);
                            setActiveCategory(group.id);
                          }}
                        />
                      ))}
                    </div>
                  </figcaption>
                </figure>
                {selectedGroup && selectedGroup.services.length >= 5 ? (
                  <figure className="service-photo-secondary">
                    <img
                      src={stylistAsset}
                      alt="A stylist shaping and finishing a client's hair"
                      loading="lazy"
                    />
                    <figcaption>Tailored to your hair.</figcaption>
                  </figure>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <section id="approach" className="approach-section section-space salon-panel salon-panel--long">
          <div className="container approach-grid">
            <div className="approach-heading">
              <p className="eyebrow eyebrow--gold"><span /> The Iconic feeling</p>
              <h2>Considered care.<br /><em>Every single visit.</em></h2>
              <p>Because the best result starts before the first snip.</p>
            </div>
            <div className="approach-list">
              <article>
                <span className="approach-number">01</span>
                <div><h3>We listen before we style.</h3><p>Your routine, your references, your real life — it all matters.</p></div>
                <Feather aria-hidden="true" />
              </article>
              <article>
                <span className="approach-number">02</span>
                <div><h3>Advice that feels like you.</h3><p>Recommendations are made for your hair, your skin and your comfort.</p></div>
                <Scissors aria-hidden="true" />
              </article>
              <article>
                <span className="approach-number">03</span>
                <div><h3>Good work, no guesswork.</h3><p>We talk through the service and price before we get started.</p></div>
                <Check aria-hidden="true" />
              </article>
            </div>
          </div>
        </section>

        <section id="gallery" className="gallery-section section-space salon-panel salon-panel--long">
          <div className="container">
            <div className="section-heading section-heading--row">
              <div>
                <p className="eyebrow"><span /> Inside Iconic</p>
                <h2>A space for<br /><em>your next chapter.</em></h2>
              </div>
              <p className="section-lede section-heading__aside">A little glimpse of the details, the care and the good hair days waiting for you.</p>
            </div>
            <div className="gallery-grid">
              <figure className="gallery-tile gallery-tile--wide">
                <img src={interiorAsset} alt="Arched mirrors and warm wood inside the salon" loading="lazy" />
                <figcaption><span>01</span> A calm chair, a fresh start.</figcaption>
              </figure>
              <figure className="gallery-tile gallery-tile--portrait">
                <img src={colourAsset} alt="Long brunette hair with soft caramel colour and glossy waves" loading="lazy" />
                <figcaption><span>02</span> A little light, a lot of movement.</figcaption>
              </figure>
              <figure className="gallery-tile gallery-tile--small">
                <img src={receptionAsset} alt="A warm, welcoming salon reception" loading="lazy" />
                <figcaption><span>03</span> Stay a little.</figcaption>
              </figure>
              <figure className="gallery-tile gallery-tile--wide">
                <img src={galleryOneAsset} alt="Iconic Unisex Salon reception lounge and product display" loading="lazy" />
                <figcaption><span>04</span> Welcome to Iconic.</figcaption>
              </figure>
              <figure className="gallery-tile gallery-tile--portrait">
                <img src={galleryTwoAsset} alt="Color bar and hair wash station at Iconic Unisex Salon" loading="lazy" />
                <figcaption><span>05</span> The Color Bar &amp; wash lounge.</figcaption>
              </figure>
              <figure className="gallery-tile gallery-tile--small">
                <img src={galleryThreeAsset} alt="Iconic Unisex Salon marble reception desk" loading="lazy" />
                <figcaption><span>06</span> Check in, slow down.</figcaption>
              </figure>
              <figure className="gallery-tile gallery-tile--portrait">
                <img src={galleryFourAsset} alt="Stylists working at arched illuminated mirrors" loading="lazy" />
                <figcaption><span>07</span> Precision at every station.</figcaption>
              </figure>
              <figure className="gallery-tile gallery-tile--wide">
                <img src={galleryFiveAsset} alt="Sunlit wash chairs and color bar" loading="lazy" />
                <figcaption><span>08</span> Calm corners for hair rituals.</figcaption>
              </figure>
              <figure className="gallery-tile gallery-tile--portrait">
                <img src={gallerySixAsset} alt="Color bar and pedicure lounge" loading="lazy" />
                <figcaption><span>09</span> Head-to-toe care.</figcaption>
              </figure>
              <figure className="gallery-tile gallery-tile--small">
                <img src={gallerySevenAsset} alt="Pedicure chairs and lounge area" loading="lazy" />
                <figcaption><span>10</span> Relax in our pedicure lounge.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="reels" className="reels-section section-space salon-panel salon-panel--long">
          <div className="container">
            <div className="section-heading section-heading--row">
              <div>
                <p className="eyebrow"><span /> Reels from Iconic</p>
                <h2>Small moments,<br /><em>big feelings.</em></h2>
              </div>
              <div className="section-heading__aside">
                <p className="section-lede">A pause in the day, shared in a few short scenes.</p>
                <a
                  href="https://www.instagram.com/iconic_salon_bardoli/?hl=en"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:opacity-80"
                >
                  <Instagram size={16} aria-hidden="true" /> Follow on Instagram
                </a>
              </div>
            </div>
            <div className="reels-grid">
              {reelItems.map((reel) => <AutoplayReel key={reel.number} reel={reel} />)}
            </div>
          </div>
        </section>

        <section id="styles" className="section-space salon-panel salon-panel--long">
          <div className="container">
            <div className="section-heading section-heading--row">
              <div>
                <p className="eyebrow"><span /> Trending looks</p>
                <h2>Main-character<br /><em>hairstyles.</em></h2>
              </div>
              <p className="section-lede section-heading__aside">
                Gen-Z approved cuts, effortless wolf layers, lived-in balayage, and sharp fades built for the feed and real life.
              </p>
            </div>
            <div className="styles-carousel">
              <div className="styles-track">
                {[
                  {
                    image: colourAsset,
                    alt: "Glass hair caramel balayage with glossy waves",
                    tag: "Gloss & Dimension",
                    name: "Glass Hair & Caramel Balayage",
                    desc: "High-shine, lived-in caramel ribbons with zero harsh roots and effortless bounce.",
                  },
                  {
                    image: stylistAsset,
                    alt: "Wolf cut and curtain bangs layered haircut",
                    tag: "Viral Cut",
                    name: "Wolf Cut & Curtain Bangs",
                    desc: "Choppy crown volume, wispy face-framing layers, and an airy 90s blowout finish.",
                  },
                  {
                    image: galleryFourAsset,
                    alt: "Textured taper fade and modern mullet",
                    tag: "Streetwear Grooming",
                    name: "Textured Taper & Modern Mullet",
                    desc: "Clean skin/mid fades, textured crop tops, and sharp line-ups tailored to your vibe.",
                  },
                  {
                    image: galleryOneAsset,
                    alt: "Butterfly layers and bouncy blowout",
                    tag: "Volume & Movement",
                    name: "Butterfly Layers & Blowout",
                    desc: "Feathered face-framing tiers with bouncy, salon-fresh volume that holds all day.",
                  },
                  {
                    image: galleryTwoAsset,
                    alt: "French bob with micro-textured ends",
                    tag: "Editorial Chic",
                    name: "French Bob & Soft Fringe",
                    desc: "Jaw-grazing precision with effortless texture and a timeless, low-maintenance silhouette.",
                  },
                  {
                    image: galleryThreeAsset,
                    alt: "Burst fade with curly top",
                    tag: "Sharp & Defined",
                    name: "Burst Fade & Textured Curls",
                    desc: "Crisp temple-to-nape gradient paired with hydrated, defined natural curls on top.",
                  },
                  {
                    image: galleryFiveAsset,
                    alt: "Espresso brunette gloss with face-framing highlights",
                    tag: "Rich Colour",
                    name: "Espresso Gloss & Money Piece",
                    desc: "Deep, mirror-like brunette tone brightened with subtle face-framing ribbons.",
                  },
                  {
                    image: gallerySixAsset,
                    alt: "Sleek middle-parted low fade",
                    tag: "Classic Modern",
                    name: "Slick Flow & Low Taper",
                    desc: "Clean, controlled length on top balanced with a neat, tailored taper around the ears.",
                  },
                ]
                  .flatMap((style, idx) => [
                    { ...style, key: `a-${idx}`, hidden: false },
                    { ...style, key: `b-${idx}`, hidden: true },
                  ])
                  .sort((a, b) => (a.hidden === b.hidden ? 0 : a.hidden ? 1 : -1))
                  .map((style) => (
                    <article
                      key={style.key}
                      aria-hidden={style.hidden || undefined}
                      className="style-card overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm"
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img src={style.image} alt={style.alt} className="h-full w-full object-cover" loading="lazy" />
                      </div>
                      <div className="p-5">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{style.tag}</p>
                        <h3 className="mt-1 text-lg font-medium">{style.name}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{style.desc}</p>
                      </div>
                    </article>
                  ))}
              </div>
            </div>
          </div>
        </section>

        <section id="reviews" className="section-space reviews-editorial salon-panel">
          <div className="container relative z-10">
            <div className="reviews-editorial__grid">
              <div className="reviews-editorial__summary">
                <img
                  src={reviewsLilyAsset}
                  alt=""
                  aria-hidden="true"
                  className="reviews-editorial__flower"
                />
                <div className="reviews-editorial__summary-copy">
                  <p className="eyebrow"><span /> Google reviews</p>
                  <h2 className="reviews-editorial__title">
                    Loved by<br />Bardoli.
                  </h2>
                  <div className="reviews-editorial__score" aria-label="4.9 out of 5 stars on Google">
                    <span className="reviews-editorial__number">4.9</span>
                    <span className="reviews-editorial__stars" aria-hidden="true">★★★★★</span>
                    <span className="reviews-editorial__caption">on Google</span>
                  </div>
                </div>
              </div>

              <div className="reviews-editorial__marquee">
                <div className="reviews-editorial__track">
                  {[
                    {
                      quote:
                        "Best unisex salon in Bardoli. They actually listen to what you want and suggest what suits your hair. Super clean and calm atmosphere.",
                      author: "Priya Patel · Google Review",
                    },
                    {
                      quote:
                        "Got my haircut and hair spa done here. Bhavesh and the team are very professional and transparent with pricing. Highly recommended!",
                      author: "Rohan Desai · Google Review",
                    },
                    {
                      quote:
                        "Amazing balayage and pedicure experience. The color bar and lounge feel so relaxing—definitely my go-to salon in Patel Nagar.",
                      author: "Neha Shah · Google Review",
                    },
                    {
                      quote:
                        "Super hygienic, calm vibe and zero pushy upselling. My keratin treatment lasted months and my hair feels healthier than ever.",
                      author: "Aayushi Mehta · Google Review",
                    },
                    {
                      quote:
                        "Cleanest fade in Bardoli. They take their time with consultations and the styling holds effortlessly.",
                      author: "Karan Joshi · Google Review",
                    },
                  ]
                    .flatMap((review, idx) => [
                      { ...review, key: `a-${idx}`, hidden: false },
                      { ...review, key: `b-${idx}`, hidden: true },
                    ])
                    .sort((a, b) => (a.hidden === b.hidden ? 0 : a.hidden ? 1 : -1))
                    .map((review) => (
                      <article
                        key={review.key}
                        aria-hidden={review.hidden || undefined}
                        className="reviews-editorial__featured"
                      >
                        <span className="reviews-editorial__mark" aria-hidden="true">“</span>
                        <p className="reviews-editorial__featured-text">
                          {review.quote}<span className="serif-quote">”</span>
                        </p>
                        <p className="reviews-editorial__meta">
                          <span className="reviews-editorial__meta-stars" aria-label="5 out of 5 stars">★★★★★</span>
                          <span className="reviews-editorial__meta-sep" aria-hidden="true">|</span>
                          <span className="reviews-editorial__meta-author">{review.author}</span>
                        </p>
                      </article>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="quote-section salon-panel">
          <div className="container quote-section__inner">
            <p className="eyebrow eyebrow--gold"><span /> A good visit begins here</p>
            <blockquote><span className="serif-quote">“</span>The right look doesn’t change who you are.<br /><em>It lets you show up as more of it.<span className="serif-quote">”</span></em></blockquote>
            <Button asChild variant="outline" size="lg" className="quote-button">
              <a href="#booking">Let’s find your look <ArrowRight /></a>
            </Button>
          </div>
        </section>

        <section id="faq" className="faq-section section-space salon-panel salon-panel--long">
          <div className="container faq-grid">
            <div className="faq-heading">
              <p className="eyebrow"><span /> Good to know</p>
              <h2>Questions,<br /><em>answered.</em></h2>
              <p>Wondering what to book? Start here, then tell us what you have in mind.</p>
              <Button asChild variant="link" className="text-link-button">
                <a href="#booking">Ask for a consultation <ArrowRight /></a>
              </Button>
            </div>
            <div className="faq-list">
              <details open>
                <summary>How do I choose the right service?<span /></summary>
                <p>Choose the closest match, and we’ll talk through your goals and routine before we begin.</p>
              </details>
              <details>
                <summary>Are you a unisex salon?<span /></summary>
                <p>Yes. Iconic welcomes everyone for cuts, styling, colour, treatments and beauty services.</p>
              </details>
              <details>
                <summary>Will I know the price before we start?<span /></summary>
                <p>Absolutely. We’ll confirm your service and price with you before any treatment begins.</p>
              </details>
              <details>
                <summary>Can I ask for a particular look?<span /></summary>
                <p>Bring a photo or tell us what you like. We’ll help shape it to your hair and your day-to-day.</p>
              </details>
              <details>
                <summary>Do I need to book ahead?<span /></summary>
                <p>Booking ahead is best for colour, treatments and occasion styling. A quick request helps us plan your visit.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="bardoli-styles-section" aria-label="Bardoli styles with us">
          <div className="container">
            <h2 className="bardoli-styles__title">BARDOLI STYLES WITH US.</h2>
          </div>
          <div className="walking-crowd-section" aria-hidden="true">
            <WalkingCrowd />
          </div>
        </section>

        <section id="visit" className="visit-section section-space salon-panel">
          <div className="container visit-grid">
            <div className="visit-info">
              <div className="visit-brand">
                <span>ICONIC SALON</span>
                <div className="visit-brand__sub">
                  <span />
                  <strong>BARDOLI</strong>
                  <span />
                </div>
              </div>
              <h2>Visit the<br />salon.</h2>
              <div className="visit-details">
                <div className="visit-detail-row">
                  <span className="visit-detail-row__label">Address</span>
                  <span className="visit-detail-row__value">
                    120/09, 119/10, Lotus Complex, Shivaji Chowk, Dhamdod Road, Patel Nagar, Bardoli, Gujarat 394601
                  </span>
                </div>
                <div className="visit-detail-row">
                  <span className="visit-detail-row__label">Hours</span>
                  <span className="visit-detail-row__value">Open daily · Closes 9 PM</span>
                </div>
                <div className="visit-detail-row">
                  <span className="visit-detail-row__label">Call</span>
                  <a href="tel:+919913860160" className="visit-detail-row__value">+91 99138 60160</a>
                </div>
              </div>
              <Button asChild size="lg" className="visit-directions-btn">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Iconic+Unisex+Salon+44G9%2BCR7+Patel+Nagar+Bardoli+Gujarat+394601"
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions <ArrowRight style={{ transform: "rotate(-45deg)" }} />
                </a>
              </Button>
            </div>

            <div className="visit-map-wrap">
              <div className="visit-map-toggle" role="group" aria-label="Map view mode">
                <button
                  type="button"
                  onClick={() => setMapView("k")}
                  className={mapView === "k" ? "is-active" : ""}
                >
                  Satellite
                </button>
                <button
                  type="button"
                  onClick={() => setMapView("m")}
                  className={mapView === "m" ? "is-active" : ""}
                >
                  Map
                </button>
              </div>
              <iframe
                title="Iconic Unisex Salon location map"
                src={`https://maps.google.com/maps?q=Iconic+Unisex+Salon+Bardoli+Gujarat+394601&t=${mapView}&z=16&ie=UTF8&iwloc=&output=embed`}
                className="visit-map-frame"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        <section id="booking" className="booking-section section-space salon-panel salon-panel--long">
          <div className="container booking-grid">
            <div className="booking-intro">
              <p className="eyebrow eyebrow--gold"><span /> Book a visit</p>
              <h2>Your chair<br /><em>is waiting.</em></h2>
              <p>Tell us what you’re thinking, and we’ll help plan a time that works.</p>
              <div className="booking-promise">
                <span className="booking-promise__icon"><CalendarDays /></span>
                <div><strong>One easy request</strong><span>Choose a service, day and time.</span></div>
              </div>
              <div className="booking-promise">
                <span className="booking-promise__icon"><Check /></span>
                <div><strong>Personal confirmation</strong><span>We’ll follow up to confirm your visit.</span></div>
              </div>
              <div className="booking-contact-list">
                <div className="booking-contact-row">
                  <Phone size={15} className="booking-contact-row__icon" aria-hidden="true" />
                  <span className="booking-contact-row__label">Phone</span>
                  <div className="booking-contact-row__value">
                    <a href="tel:+919913860160">+91 99138 60160</a>
                    <a href="tel:+917711811818">+91 77118 11818</a>
                  </div>
                </div>
                <div className="booking-contact-row">
                  <Clock size={15} className="booking-contact-row__icon" aria-hidden="true" />
                  <span className="booking-contact-row__label">Hours</span>
                  <span className="booking-contact-row__value">Open daily · Closes 9 PM</span>
                </div>
                <div className="booking-contact-row">
                  <Instagram size={15} className="booking-contact-row__icon" aria-hidden="true" />
                  <span className="booking-contact-row__label">Instagram</span>
                  <a
                    href="https://www.instagram.com/iconic_salon_bardoli/?hl=en"
                    target="_blank"
                    rel="noreferrer"
                    className="booking-contact-row__value"
                  >
                    @iconic_salon_bardoli
                  </a>
                </div>
                <div className="booking-contact-row">
                  <Mail size={15} className="booking-contact-row__icon" aria-hidden="true" />
                  <span className="booking-contact-row__label">Email</span>
                  <a href="mailto:iconicsalon23@gmail.com" className="booking-contact-row__value">
                    iconicsalon23@gmail.com
                  </a>
                </div>
                <div className="booking-contact-row">
                  <MapPin size={15} className="booking-contact-row__icon" aria-hidden="true" />
                  <span className="booking-contact-row__label">Address</span>
                  <span className="booking-contact-row__value">
                    120/09, 119/10, Lotus Complex, Shivaji Chowk, Dhamdod Road (44G9+CR7, Patel Nagar), Bardoli, Gujarat 394601
                  </span>
                </div>
              </div>
            </div>
            <div className="booking-form-wrap">
              <form className="booking-form" onSubmit={prepareBooking}>
                <div className="booking-form__heading">
                  <span className="booking-form__eyebrow">APPOINTMENT REQUEST <span /></span>
                  <h3>Let’s get you in the chair.</h3>
                </div>
                <div className="form-field">
                  <Label htmlFor="guest-name">Your name</Label>
                  <Input id="guest-name" name="guestName" placeholder="Name" autoComplete="name" required />
                </div>
                <div className="form-field">
                  <Label htmlFor="service-choice">Service</Label>
                  <Select value={selectedService} onValueChange={setSelectedService}>
                    <SelectTrigger id="service-choice" className="booking-select">
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {allServices.map((service) => (
                        <SelectItem key={service.name} value={service.name}>{service.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <Label htmlFor="preferred-date">Preferred date</Label>
                    <Input id="preferred-date" name="preferredDate" type="date" required />
                  </div>
                  <div className="form-field">
                    <Label htmlFor="preferred-time">Preferred time</Label>
                    <Select name="preferredTime" defaultValue="Morning">
                      <SelectTrigger id="preferred-time" className="booking-select">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Morning">Morning</SelectItem>
                        <SelectItem value="Afternoon">Afternoon</SelectItem>
                        <SelectItem value="Evening">Evening</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button type="submit" size="lg" className="booking-submit">
                  Prepare my request <ArrowRight />
                </Button>
                {bookingRequest ? (
                  <div className="booking-result" role="status">
                    <p>Your message is ready to send:</p>
                    <blockquote>{bookingRequest}</blockquote>
                    <Button type="button" variant="outline" size="sm" onClick={copyBookingRequest}>
                      <Copy /> {copied ? "Copied" : "Copy request"}
                    </Button>
                    {copyError ? <span className="copy-error">Copy was unavailable. Select the message above to copy it.</span> : null}
                  </div>
                ) : null}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__top">
          <a className="brand-lockup brand-lockup--footer" href="#top" aria-label="Iconic Unisex Salon home">
            <span className="flex flex-col items-start">
              <img src="/iconic-wordmark.png" alt="Iconic" className="h-8 w-auto rounded-sm object-contain" />
              <span className="brand-subtitle mt-0.5">UNISEX SALON</span>
            </span>
          </a>
          <p>Good hair. Good energy. Just you.</p>
          <Button asChild variant="outline" size="sm" className="footer-top-link">
            <a href="#top">Back to top <ArrowRight /></a>
          </Button>
        </div>
        <div className="container site-footer__bottom">
          <span>© {new Date().getFullYear()} Iconic Unisex Salon</span>
          <span>
            Made by{' '}
            <a
              href="https://gadhavi.me"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:opacity-80"
            >
              Alaiya technologies
            </a>
          </span>
        </div>
      </footer>
      <a
        href="https://wa.me/917711811818?text=Hi%20Iconic%20Unisex%20Salon%2C%20I%20would%20like%20to%20book%20an%20appointment."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
          <path d="M16.004 2.667C8.652 2.667 2.667 8.652 2.667 16.004c0 2.356.617 4.656 1.79 6.683L2.55 29.333l6.817-1.787a13.27 13.27 0 0 0 6.637 1.787h.006c7.352 0 13.337-5.985 13.337-13.337 0-3.562-1.387-6.911-3.906-9.43a13.25 13.25 0 0 0-9.437-3.899Zm0 24.426h-.005a11.06 11.06 0 0 1-5.636-1.542l-.404-.24-4.045 1.06 1.08-3.944-.263-.418a11.028 11.028 0 0 1-1.693-5.887c0-6.11 4.971-11.081 11.084-11.081 2.959 0 5.74 1.153 7.832 3.247a11.005 11.005 0 0 1 3.24 7.839c0 6.112-4.971 11.084-11.19 11.084Zm6.08-8.303c-.333-.167-1.97-.972-2.275-1.083-.305-.111-.527-.167-.75.167-.222.333-.86 1.083-1.055 1.305-.194.222-.389.25-.722.083-.333-.167-1.406-.518-2.679-1.653-.99-.883-1.659-1.974-1.853-2.307-.194-.333-.021-.513.146-.679.15-.15.333-.389.5-.583.167-.194.222-.333.333-.555.111-.222.056-.417-.028-.583-.083-.167-.75-1.805-1.027-2.472-.27-.65-.545-.562-.75-.572l-.639-.011c-.222 0-.583.083-.889.417-.305.333-1.166 1.139-1.166 2.777 0 1.639 1.194 3.222 1.361 3.444.167.222 2.35 3.588 5.693 5.031.795.343 1.416.548 1.9.701.798.254 1.525.218 2.099.132.64-.096 1.97-.805 2.248-1.583.278-.778.278-1.444.194-1.583-.083-.139-.305-.222-.639-.389Z" />
        </svg>
      </a>
    </div>
  );
}