import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const asset = (filename) => `${import.meta.env.BASE_URL}images/${filename}`;
const bookingUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdhF_EvTOCxTG6m6nB6O72Hpz1c0Sr_9je3JhR0K4F70yUAoQ/viewform?usp=dialog";
const whatsappUrl = "https://wa.me/254105279836";

const destinations = [
  {
    name: "Lake Nakuru National Park",
    category: "Wildlife & nature",
    description:
      "A remarkable wildlife sanctuary known for its flamingos, rhinos, and beautiful lake views.",
    image: "lake-nakuru.jpg",
    imageAlt: "Lake Nakuru and its surrounding landscape",
    number: "01",
  },
  {
    name: "Menengai Crater",
    category: "Rift Valley views",
    description:
      "Take in the vast caldera and sweeping views from one of the region’s most striking landmarks.",
    image: "menengai-crater.jpg",
    imageAlt: "The dramatic landscape of Menengai Crater",
    number: "02",
  },
  {
    name: "Karuru Waterfalls",
    category: "Waterfall trails",
    description:
      "Discover a spectacular multi-tiered waterfall tucked into the lush Aberdare landscape.",
    image: "karuru-falls.jpg",
    imageAlt: "Karuru Waterfalls surrounded by greenery",
    number: "03",
  },
];

const galleryPhotos = [
  ["image1.jpg", "Lake Nakuru and its open skies"],
  ["image2.jpg", "The wide landscape around Menengai"],
  ["image3.jpg", "A wildlife adventure in Kenya"],
  ["image4.jpg", "A waterfall framed by green forest"],
  ["image5.jpg", "A scenic corner of the Rift Valley"],
  ["image6.jpg", "A view from a Kenyan adventure"],
  ["image7.JPG", "A quiet moment in the Kenyan landscape"],
  ["image8.JPG", "Water and greenery on a nature trail"],
  ["image9.JPG", "A scenic view from the highlands"],
  ["image10.JPG", "A waterfall among the trees"],
  ["lake-nakuru.jpg", "Lake Nakuru National Park"],
  ["karuru-falls.jpg", "Karuru Waterfalls in Aberdare"],
  ["menengai-crater.jpg", "Menengai Crater in Nakuru County"],
  ["image11.jpeg", "A view across the Rift Valley"],
  ["image12.jpg", "An outdoor adventure in Kenya"],
  ["image13.jpg", "A natural landscape in Nakuru"],
  ["image14.jpg", "A beautiful view along the trail"],
  ["image15.jpg", "The rich scenery of the Kenyan highlands"],
  ["image16.jpg", "A quiet moment in nature"],
  ["image17.jpg", "A scenic stop on the journey"],
  ["image18.jpg", "A memorable view of the outdoors"],
  ["image19.jpg", "The landscape around Nakuru"],
  ["image20.jpg", "A trail through Kenya's natural beauty"],
  ["image21.jpg", "A final look at the great outdoors"],
].map(([image, alt], index) => ({ image, alt, index }));

const navigation = [
  ["Home", "./index.html", "home"],
  ["Attractions", "./attractions.html", "attractions"],
  ["Gallery", "./gallery.html", "gallery"],
  ["Contact", "./contact.html", "contact"],
];

function PageMetadata({ title, description }) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [title, description]);

  return null;
}

function Header({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#14251f]/95 text-white shadow-lg shadow-black/5 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="./index.html"
          className="flex items-center gap-3 rounded-sm"
          aria-label="Waterfall Tours N Travel home"
        >
          <img
            src={asset("logo.png")}
            alt=""
            className="h-11 w-11 rounded-full border border-white/20 object-cover"
          />
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-wide sm:text-xl">
              Waterfall
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#dfbd85]">
              Tours & Travel
            </span>
          </span>
        </a>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-2xl text-white transition hover:border-[#dfbd85] hover:text-[#dfbd85] md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>

        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-[76px] flex-col gap-1 border-t border-white/10 bg-[#14251f] px-5 py-5 shadow-xl md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {navigation.map(([label, href, key]) => (
            <a
              key={key}
              href={href}
              aria-current={page === key ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={`rounded px-3 py-3 text-sm font-medium transition md:px-0 md:py-2 ${
                page === key
                  ? "text-[#e7c894]"
                  : "text-white/75 hover:text-[#e7c894]"
              }`}
            >
              {label}
            </a>
          ))}
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[#d6a35e] px-5 py-3 text-sm font-bold text-[#1d2b24] transition hover:bg-[#e8bd7d] md:ml-2 md:mt-0"
          >
            Plan a trip <span className="ml-2" aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#14251f] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:px-8 md:grid-cols-[1fr_auto] md:items-end lg:px-12">
        <div>
          <a href="./index.html" className="font-display text-2xl font-semibold">
            Waterfall Tours
          </a>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/60">
            Thoughtful local adventures, beautiful places, and memories worth
            taking home. Based in Nakuru, Kenya.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-[#e7c894]">
              {label}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-white/45 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <p>© {new Date().getFullYear()} Waterfall Tours N Travel. All rights reserved.</p>
          <p>Built by Wiston1568 · Nakuru, Kenya</p>
        </div>
      </div>
    </footer>
  );
}

function ButtonLink({ href, children, secondary = false, ...props }) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition duration-200 hover:-translate-y-0.5 ${
        secondary
          ? "border border-white/55 bg-white/5 text-white hover:border-white hover:bg-white/15"
          : "bg-[#d6a35e] text-[#1d2b24] shadow-lg shadow-black/10 hover:bg-[#edc487]"
      }`}
      {...props}
    >
      {children}
    </a>
  );
}

function Hero({
  images,
  eyebrow,
  title,
  description,
  children,
  size = "large",
  align = "left",
}) {
  const [active, setActive] = useState(0);
  const compact = size === "compact";

  useEffect(() => {
    if (images.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % images.length),
      5500,
    );
    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <section
      className={`relative isolate flex overflow-hidden bg-[#14251f] ${
        compact ? "min-h-[390px] items-end md:min-h-[470px]" : "min-h-[620px] items-center md:min-h-[740px]"
      }`}
    >
      {images.map((image, index) => (
        <img
          key={image.src}
          src={asset(image.src)}
          alt=""
          aria-hidden="true"
          fetchPriority={index === 0 ? "high" : "auto"}
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-[1400ms] ${
            active === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102019]/90 via-[#14251f]/55 to-[#14251f]/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#14251f]/65 via-transparent to-black/10" />
      <div
        className={`mx-auto w-full max-w-7xl px-6 ${
          compact ? "pb-16 pt-24 sm:px-8 md:pb-20 lg:px-12" : "py-24 sm:px-8 md:py-32 lg:px-12"
        }`}
      >
        <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-[#edc487]">
            {align === "left" && <span className="h-px w-9 bg-[#edc487]" />}
            {eyebrow}
          </p>
          <h1 className="font-display text-5xl font-medium leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[82px]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
            {description}
          </p>
          {children && (
            <div className={`mt-9 flex flex-wrap gap-3 ${align === "center" ? "justify-center" : ""}`}>
              {children}
            </div>
          )}
        </div>
      </div>
      {images.length > 1 && (
        <div className="absolute bottom-7 right-6 flex items-center gap-2 sm:right-10">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show slide ${index + 1}`}
              aria-pressed={active === index}
              className={`h-1.5 rounded-full transition-all ${
                active === index ? "w-9 bg-[#edc487]" : "w-3 bg-white/55 hover:bg-white"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl`}>
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b7138]">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#17251f] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-7 text-[#68736c]">{description}</p>}
    </div>
  );
}

function DestinationCard({ destination }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-[0_8px_35px_rgba(27,44,35,0.07)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_55px_rgba(27,44,35,0.14)]">
      <a href="./attractions.html" className="relative block aspect-[4/3] overflow-hidden">
        <img
          src={asset(destination.image)}
          alt={destination.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#385346]">
          {destination.category}
        </span>
        <span className="absolute bottom-4 right-5 font-display text-4xl text-white/80 drop-shadow">
          {destination.number}
        </span>
      </a>
      <div className="p-6 sm:p-7">
        <h3 className="font-display text-2xl font-semibold text-[#1b3026]">{destination.name}</h3>
        <p className="mt-3 min-h-[3.5rem] text-sm leading-6 text-[#68736c]">
          {destination.description}
        </p>
        <a
          href="./attractions.html"
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#8b6738] transition group-hover:gap-3"
        >
          Explore destination <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}

function DestinationsSection({ home = false }) {
  return (
    <section className="bg-[#f7f7f2] px-6 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="The places that stay with you"
            title={home ? "A little closer to extraordinary" : "Find your kind of adventure"}
            description="From quiet crater views to powerful waterfalls, discover what makes Kenya's landscapes unforgettable."
          />
          {home && (
            <a
              href="./attractions.html"
              className="mb-1 inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#8b6738] hover:text-[#17251f]"
            >
              All destinations <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-5 lg:mt-14 lg:gap-7">
          {destinations.map((destination) => (
            <DestinationCard key={destination.name} destination={destination} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ images, label, title, description, reverse = false }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % images.length),
      4200,
    );
    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <article className={`grid overflow-hidden rounded-3xl bg-white shadow-[0_10px_45px_rgba(27,44,35,0.08)] md:grid-cols-2 ${reverse ? "md:[&>div:first-child]:order-2" : ""}`}>
      <div className="group relative min-h-[300px] overflow-hidden md:min-h-[400px]">
        {images.map((image, index) => (
          <img
            key={image.src}
            src={asset(image.src)}
            alt={image.alt}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              active === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <span className="absolute bottom-5 left-5 rounded-full border border-white/40 bg-black/25 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
          {label}
        </span>
      </div>
      <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b7138]">A local touch</p>
        <h3 className="mt-4 font-display text-3xl font-semibold leading-tight text-[#1b3026] sm:text-4xl">
          {title}
        </h3>
        <p className="mt-5 text-base leading-7 text-[#68736c]">{description}</p>
        <a
          href="./contact.html"
          className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#8b6738] hover:text-[#17251f]"
        >
          Ask us about it <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}

function HomePage() {
  const heroImages = [
    { src: "waterfall1.jpg" },
    { src: "waterfall2.jpg" },
    { src: "waterfall3.jpg" },
  ];

  return (
    <>
      <PageMetadata
        title="Waterfall Tours & Adventures | Discover Kenya"
        description="Explore Kenya's most beautiful waterfalls and landscapes with affordable guided adventures from Nakuru."
      />
      <Hero
        images={heroImages}
        eyebrow="Your adventure begins in Nakuru"
        title={<>Kenya, wild<br />and wonderful.</>}
        description="Chase waterfalls, breathe in the Rift Valley, and discover the magic of Kenya with people who call it home."
      >
        <ButtonLink href={bookingUrl} target="_blank" rel="noopener noreferrer">
          Plan your adventure <span aria-hidden="true">↗</span>
        </ButtonLink>
        <ButtonLink href="./attractions.html" secondary>
          Explore destinations
        </ButtonLink>
      </Hero>

      <section className="border-b border-[#e7e8df] bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-7 text-center sm:grid-cols-3 sm:px-8 lg:px-12">
          {[
            ["01", "Rooted in Nakuru"],
            ["02", "Made for discovery"],
            ["03", "Memories over miles"],
          ].map(([number, text]) => (
            <p key={number} className="flex items-center justify-center gap-3 text-sm font-semibold text-[#43574b]">
              <span className="font-display text-xl text-[#bb8d50]">{number}</span>
              {text}
            </p>
          ))}
        </div>
      </section>

      <DestinationsSection home />

      <section className="bg-[#e9ede5] px-6 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 md:mb-14">
            <SectionHeading
              eyebrow="More than a tour"
              title="Meet the culture along the way"
              description="Bring home a piece of the places you visit, created by local artists and makers."
              centered
            />
          </div>
          <div className="space-y-7">
            <ExperienceCard
              label="Made by local artisans"
              title="Traditional beadwork & embroidery"
              description="Discover handcrafted waist beads, bangles, necklaces, and embroidered pieces celebrating local craft and culture."
              images={[
                { src: "beads1.jpeg", alt: "Handcrafted beadwork by a local artisan" },
                { src: "beads2.jpeg", alt: "Colorful traditional beads" },
                { src: "waistbeads1.jpeg", alt: "Handmade waist beads" },
                { src: "waistbeads2.jpeg", alt: "Traditional beaded jewelry" },
              ]}
            />
            <ExperienceCard
              reverse
              label="Art with a personal touch"
              title="Henna & tattoo art"
              description="Add a little creativity to your journey with intricate henna patterns and expressive designs from local artists."
              images={[
                { src: "tatto1.jpeg", alt: "Artistic tattoo design" },
                { src: "tatto2.jpeg", alt: "Tattoo art detail" },
                { src: "hinna1.jpeg", alt: "Decorative henna art" },
                { src: "hinna2.jpeg", alt: "Intricate henna pattern" },
              ]}
            />
          </div>
        </div>
      </section>

      <Callout />
    </>
  );
}

function AttractionsPage() {
  return (
    <>
      <PageMetadata
        title="Attractions | Waterfall Tours & Adventures"
        description="Explore Lake Nakuru, Menengai Crater, Karuru Falls, and more beautiful destinations around Kenya's Rift Valley."
      />
      <Hero
        size="compact"
        images={[
          { src: "attraction1.png" },
          { src: "attraction2.png" },
          { src: "attraction3.png" },
        ]}
        eyebrow="Nakuru and the Rift Valley"
        title={<>Somewhere<br />worth getting lost.</>}
        description="Big skies, beautiful trails, and the kind of moments that make you want to stay a little longer."
      />
      <section className="bg-white px-6 py-16 text-center sm:px-8 md:py-20">
        <SectionHeading
          eyebrow="Start exploring"
          title="Kenya has a way of surprising you"
          description="Pick a place to begin. We'll help you make the most of the journey."
          centered
        />
      </section>
      <DestinationsSection />
      <section className="bg-[#e9ede5] px-6 py-16 text-center sm:px-8 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b7138]">There is more out there</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-[#17251f] sm:text-4xl">
          More adventures are on the way
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-[#68736c]">
          We’re growing our collection of local experiences across Kenya. Get in touch and tell us what you’d love to explore.
        </p>
        <a
          href="./contact.html"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1f3a2f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#315743]"
        >
          Talk to our team <span aria-hidden="true">→</span>
        </a>
      </section>
      <Callout />
    </>
  );
}

function GalleryPage() {
  const [visibleCount, setVisibleCount] = useState(6);
  const visiblePhotos = galleryPhotos.slice(0, visibleCount);

  return (
    <>
      <PageMetadata
        title="Gallery | Waterfall Tours N Travel"
        description="See the waterfalls, wildlife, and landscapes of Kenya in the Waterfall Tours photo gallery."
      />
      <Hero
        size="compact"
        align="center"
        images={[
          { src: "waterfall2.jpg" },
          { src: "image3.jpg" },
          { src: "karuru-falls.jpg" },
        ]}
        eyebrow="A few reasons to take the scenic route"
        title={<>The journey<br />looks good on you.</>}
        description="A glimpse of the waterfalls, wildlife, and wild places waiting for you in Kenya."
      />
      <main className="bg-[#f7f7f2] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 border-b border-[#dfe2d9] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="The photo journal"
              title="Scenes from the journey"
              description="Every trail, view, and waterfall has a story. Here are a few of ours."
            />
            <p className="shrink-0 pb-1 text-sm font-medium text-[#68736c]">
              Showing {visiblePhotos.length} of {galleryPhotos.length} photographs
            </p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {visiblePhotos.map((photo) => (
              <figure
                key={photo.image}
                className={`group relative overflow-hidden rounded-xl bg-[#e7e8df] ${
                  photo.index % 7 === 0 ? "sm:row-span-2" : ""
                }`}
              >
                <img
                  src={asset(photo.image)}
                  alt={photo.alt}
                  loading={photo.index < 6 ? "eager" : "lazy"}
                  className={`h-full min-h-[190px] w-full object-cover transition duration-700 group-hover:scale-105 sm:min-h-[240px] ${
                    photo.index % 7 === 0 ? "sm:min-h-[500px]" : ""
                  }`}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-12 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
                  {photo.alt}
                </figcaption>
              </figure>
            ))}
          </div>
          {visibleCount < galleryPhotos.length && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((count) => Math.min(count + 6, galleryPhotos.length))
                }
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#9ba79d] px-7 py-3 text-sm font-bold text-[#31513e] transition hover:border-[#31513e] hover:bg-[#31513e] hover:text-white"
              >
                Load more photos <span aria-hidden="true">↓</span>
              </button>
            </div>
          )}
        </div>
      </main>
      <Callout />
    </>
  );
}

function ContactPage() {
  const [activeTab, setActiveTab] = useState("contact");
  const [copyMessage, setCopyMessage] = useState("");

  async function copyNumber(number) {
    try {
      await navigator.clipboard.writeText(number);
      setCopyMessage(`Copied ${number}`);
    } catch {
      setCopyMessage("Copy is unavailable here. You can select the number to copy it.");
    }
    window.setTimeout(() => setCopyMessage(""), 3000);
  }

  return (
    <>
      <PageMetadata
        title="Contact | Waterfall Tours N Travel"
        description="Contact Waterfall Tours N Travel in Nakuru to plan an adventure or learn about M-Pesa payments."
      />
      <Hero
        size="compact"
        align="center"
        images={[
          { src: "waterfall3.jpg" },
          { src: "menengai-crater.jpg" },
          { src: "waterfall1.jpg" },
        ]}
        eyebrow="Real people, local knowledge"
        title={<>Let’s plan<br />something lovely.</>}
        description="Questions about a trip, a destination, or payment? We’re happy to help."
      />
      <main className="bg-[#f7f7f2] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <SectionHeading
              eyebrow="Get in touch"
              title="We’re just a message away"
              description="Reach the team directly, connect with us online, or find the details for M-Pesa payments."
              centered
            />
          </div>

          <div
            className="mx-auto mt-9 flex max-w-xl rounded-full border border-[#dfe2d9] bg-white p-1.5 shadow-sm"
            role="tablist"
            aria-label="Contact and payment information"
          >
            {[
              ["contact", "Contact & socials"],
              ["mpesa", "M-Pesa payments"],
            ].map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                role="tab"
                id={`${tab}-tab`}
                aria-selected={activeTab === tab}
                aria-controls={`${tab}-panel`}
                onClick={() => setActiveTab(tab)}
                className={`min-h-12 flex-1 rounded-full px-3 text-xs font-bold transition sm:px-5 sm:text-sm ${
                  activeTab === tab
                    ? "bg-[#1f3a2f] text-white shadow"
                    : "text-[#68736c] hover:text-[#1f3a2f]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {activeTab === "contact" ? (
            <section
              id="contact-panel"
              role="tabpanel"
              aria-labelledby="contact-tab"
              className="mt-7 grid gap-5 md:grid-cols-2"
            >
              <ContactCard
                label="Main line"
                title="Head office"
                number="254105279836"
                displayNumber="+254 105 279 836"
                telNumber="+254105279836"
                whatsapp={whatsappUrl}
                copyNumber={copyNumber}
              >
                <SocialLink href="https://chat.whatsapp.com/JfwOyhSZ1dEEv4mvfPcf1L?mode=wwt" label="Join our WhatsApp group">
                  WhatsApp group
                </SocialLink>
                <SocialLink href="https://instagram.com/loup.lil" label="Visit our Instagram">
                  Instagram
                </SocialLink>
                <SocialLink href="https://tiktok.com/@5ive9ine359" label="Visit our TikTok">
                  TikTok
                </SocialLink>
              </ContactCard>
              <ContactCard
                label="We’re here to help"
                title="Team contact"
                number="0713334160"
                displayNumber="0713 334 160"
                telNumber="+254713334160"
                whatsapp={whatsappUrl}
                copyNumber={copyNumber}
              >
                <SocialLink href="https://instagram.com/loup.lil" label="Visit our Instagram">
                  Instagram
                </SocialLink>
                <SocialLink href="https://tiktok.com/@5ive9ine359" label="Visit our TikTok">
                  TikTok
                </SocialLink>
              </ContactCard>
            </section>
          ) : (
            <section
              id="mpesa-panel"
              role="tabpanel"
              aria-labelledby="mpesa-tab"
              className="mx-auto mt-7 max-w-2xl"
            >
              <div className="rounded-3xl bg-[#1f3a2f] p-7 text-white shadow-xl shadow-[#1f3a2f]/10 sm:p-10">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e7c894]">Pochi la Biashara</p>
                    <h2 className="mt-3 font-display text-3xl font-semibold">Pay with M-Pesa</h2>
                    <p className="mt-3 max-w-md text-sm leading-6 text-white/70">
                      Use these business details to send your payment directly and securely through M-Pesa.
                    </p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-xl text-[#e7c894]" aria-hidden="true">
                    KSh
                  </span>
                </div>
                <dl className="mt-8 divide-y divide-white/15 rounded-2xl border border-white/15 px-5">
                  <DetailRow label="Business" value="Waterfall Tours N Travel" />
                  <DetailRow label="Pochi number" value="0713 334 160" />
                  <DetailRow label="Account name" value="Victor Macharia" />
                </dl>
                <div className="mt-6 rounded-2xl bg-white/10 p-5">
                  <p className="text-sm font-bold text-[#e7c894]">Need to confirm a payment?</p>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    Call us or send the M-Pesa confirmation message on WhatsApp.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href="tel:+254105279836" className="rounded-full bg-[#d6a35e] px-5 py-3 text-sm font-bold text-[#1d2b24] transition hover:bg-[#edc487]">
                      Call 0105 279 836
                    </a>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">
                      WhatsApp us
                    </a>
                  </div>
                </div>
              </div>
            </section>
          )}

          <p role="status" aria-live="polite" className="mt-5 min-h-6 text-center text-sm text-[#31513e]">
            {copyMessage}
          </p>
        </div>
      </main>
      <Callout />
    </>
  );
}

function ContactCard({
  label,
  title,
  number,
  displayNumber,
  telNumber,
  whatsapp,
  copyNumber,
  children,
}) {
  return (
    <article className="flex flex-col rounded-3xl border border-[#e5e7df] bg-white p-7 shadow-[0_12px_40px_rgba(27,44,35,0.05)] sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#9b7138]">{label}</p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-[#1b3026]">{title}</h2>
      <a href={`tel:${telNumber}`} className="mt-5 inline-flex w-fit text-xl font-semibold tracking-wide text-[#31513e] hover:text-[#9b7138]">
        {displayNumber}
      </a>
      <button
        type="button"
        onClick={() => copyNumber(number)}
        className="mt-1 w-fit text-xs font-semibold text-[#7a857d] underline decoration-[#c4c9bf] underline-offset-4 hover:text-[#31513e]"
      >
        Copy number
      </button>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={`tel:${telNumber}`} className="rounded-full bg-[#1f3a2f] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#315743]">
          Call us
        </a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#cbd3c9] px-5 py-3 text-sm font-bold text-[#31513e] transition hover:border-[#31513e] hover:bg-[#f1f4ef]">
          WhatsApp
        </a>
      </div>
      <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 border-t border-[#e7e8df] pt-5">
        {children}
      </div>
    </article>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-sm font-semibold text-[#65736a] underline decoration-[#c6ccc2] underline-offset-4 transition hover:text-[#31513e] hover:decoration-[#31513e]"
    >
      {children}
    </a>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-white/55">{label}</dt>
      <dd className="text-sm font-semibold text-white">{value}</dd>
    </div>
  );
}

function Callout() {
  return (
    <section className="bg-[#e9ede5] px-6 py-16 sm:px-8 md:py-20 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 rounded-3xl bg-[#1f3a2f] p-8 text-white sm:p-10 md:flex-row md:items-center md:justify-between md:p-12">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e7c894]">Your next story starts here</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            Ready to see Kenya differently?
          </h2>
          <p className="mt-3 leading-7 text-white/70">
            Tell us what you love. We’ll help you plan a day worth remembering.
          </p>
        </div>
        <ButtonLink href={bookingUrl} target="_blank" rel="noopener noreferrer">
          Let’s plan a trip <span aria-hidden="true">↗</span>
        </ButtonLink>
      </div>
    </section>
  );
}

function App() {
  const path = window.location.pathname.toLowerCase();
  let page = "home";
  let content = <HomePage />;

  if (path.endsWith("/attractions.html")) {
    page = "attractions";
    content = <AttractionsPage />;
  } else if (path.endsWith("/gallery.html")) {
    page = "gallery";
    content = <GalleryPage />;
  } else if (path.endsWith("/contact.html")) {
    page = "contact";
    content = <ContactPage />;
  }

  return (
    <div className="min-h-screen">
      <Header page={page} />
      {content}
      <Footer />
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
