import { Link } from "@tanstack/react-router";
import { Ban, ChevronDown, Star } from "lucide-react";
import { type Variants, motion } from "motion/react";

const HERO_BG =
  "/assets/whatsapp_image_2026-03-29_at_4.41.39_pm_1-019d42fa-9594-75fa-bc00-b0edb90abc94.jpeg";

const ABOUT_IMG =
  "/assets/whatsapp_image_2026-03-31_at_2.12.14_pm-019d4312-1fb8-75b9-9af1-7fd9a096483c.jpeg";

const featuredItems = [
  {
    name: "Signature Cold Coffee",
    desc: "Our house-blend cold brew with a touch of vanilla cream — smooth, bold, and utterly refreshing.",
    price: "₹180",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80",
    tag: "Bestseller",
  },
  {
    name: "Masala Chai Latte",
    desc: "Authentic Indian spiced chai blended with steamed milk — a perfect fusion of tradition and comfort.",
    price: "₹120",
    image:
      "https://images.unsplash.com/photo-1578020190125-f4f7c18bc9cb?auto=format&fit=crop&w=600&q=80",
    tag: "Fan Favourite",
  },
  {
    name: "Grilled Sandwich",
    desc: "Loaded with fresh garden veggies and melted cheese on golden sourdough — toasty perfection.",
    price: "₹160",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80",
    tag: "Must Try",
  },
];

const testimonials = [
  {
    quote:
      "The best coffee in Shahapur! Cozy ambiance and very friendly staff. I come here every weekend!",
    name: "Priya S.",
    role: "Regular Guest",
    initials: "PS",
  },
  {
    quote:
      "Cafe Carissa is our go-to weekend spot. The Masala Chai Latte is simply amazing — nothing like it!",
    name: "Rahul M.",
    role: "Food Enthusiast",
    initials: "RM",
  },
  {
    quote:
      "Loved the grilled sandwiches and the warm atmosphere. Every visit feels like coming home.",
    name: "Sneha K.",
    role: "Local Foodie",
    initials: "SK",
  },
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
    alt: "Warm cafe corner with cozy seating",
  },
  {
    src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=600&q=80",
    alt: "Beautiful latte art by our barista",
  },
  {
    src: "https://images.unsplash.com/photo-1512568400610-61aa8fc2d4bc?auto=format&fit=crop&w=600&q=80",
    alt: "Cafe exterior with inviting entrance",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=600&q=80",
    alt: "Cozy corner with soft lighting",
  },
  {
    src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=600&q=80",
    alt: "Fresh pastry display at Cafe Carissa",
  },
  {
    src: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80",
    alt: "Artisan coffee cup on wooden table",
  },
];

const stripImages = [
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1512568400610-61aa8fc2d4bc?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=400&q=60",
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 },
  },
};

export default function Home() {
  return (
    <main>
      {/* ── Hero ── */}
      <section
        className="relative h-screen min-h-[600px] flex items-center justify-center"
        aria-label="Hero"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_BG})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/65"
          aria-hidden="true"
        />

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="font-sans text-[11px] uppercase tracking-[0.35em] text-white mb-4 block">
              Shahapur, Maharashtra
            </span>
          </motion.div>

          <motion.h1
            className="font-serif text-5xl md:text-6xl lg:text-7xl text-cafe-gold font-bold leading-tight mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            Welcome to
            <br />
            Cafe Carissa
          </motion.h1>

          <motion.div
            className="w-16 h-px bg-cafe-gold mx-auto my-5"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 64, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          />

          <motion.p
            className="font-sans text-white text-lg md:text-xl mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            Dine-in &amp; Takeaway &nbsp;|&nbsp; Shahapur, Maharashtra
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
          >
            <Link
              to="/menu"
              className="btn-gold text-base min-h-[48px] inline-flex items-center"
              data-ocid="hero.primary_button"
            >
              Explore Menu
            </Link>
            <Link
              to="/contact"
              className="btn-outline-cream text-base min-h-[48px] inline-flex items-center"
              data-ocid="hero.secondary_button"
            >
              Find Us
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY }}
          aria-hidden="true"
        >
          <ChevronDown size={28} />
        </motion.div>
      </section>

      {/* ── No Delivery Banner ── */}
      <section className="bg-cafe-peach py-4 px-4" aria-label="Service notice">
        <div className="container-cafe flex items-center justify-center gap-3 text-center">
          <Ban
            size={18}
            className="text-cafe-dark shrink-0"
            aria-hidden="true"
          />
          <p className="font-sans font-semibold text-cafe-dark text-sm md:text-base">
            <span className="font-bold">No Home Delivery</span> — We serve
            Dine-in &amp; Takeaway Only
          </p>
        </div>
      </section>

      {/* ── Photo Strip ── */}
      <section
        className="py-6 overflow-hidden bg-cafe-cream/50"
        aria-hidden="true"
      >
        <div className="marquee-container">
          <div className="marquee-track">
            {[
              ...stripImages.map((src, i) => ({ src, id: `a${i}` })),
              ...stripImages.map((src, i) => ({ src, id: `b${i}` })),
            ].map(({ src, id }) => (
              <img
                key={id}
                src={src}
                alt=""
                className="w-48 h-32 object-cover rounded-xl mx-2 opacity-80 hover:opacity-100 transition-opacity"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── About Section ── */}
      <section
        className="section-padding bg-cafe-cream"
        aria-labelledby="about-heading"
      >
        <div className="container-cafe">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
              viewport={{ once: true, margin: "-80px" }}
            >
              <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-cafe-gold mb-3">
                Our Story
              </p>
              <h2
                id="about-heading"
                className="font-serif text-3xl md:text-4xl font-bold text-cafe-green mb-2"
              >
                More Than
                <br />
                <em className="font-serif italic text-cafe-gold">
                  Just a Cafe
                </em>
              </h2>
              <div className="gold-divider w-16 mt-4 mb-6" />
              <p className="font-sans text-white text-base leading-relaxed mb-5">
                Cafe Carissa is more than just a café — it&apos;s a cozy escape
                where warm ambience meets soulful vibes. Designed for comfort
                and connection, it&apos;s the kind of place where you can slow
                down, have meaningful conversations, or simply enjoy your own
                quiet moment.
              </p>
              <p className="font-sans text-cafe-dark/75 text-base leading-relaxed mb-8">
                With flavourful dishes and refreshing drinks crafted with care,
                every visit feels special. From comforting meals to vibrant
                mocktails, Cafe Carissa is all about creating an experience that
                stays with you, even after you leave.
              </p>
              <Link
                to="/menu"
                className="btn-gold inline-flex items-center text-sm"
                data-ocid="about.menu.button"
              >
                View Our Menu
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
              viewport={{ once: true, margin: "-80px" }}
              className="relative"
            >
              <div className="absolute -inset-3 bg-cafe-gold/10 rounded-3xl -z-10" />
              <img
                src={ABOUT_IMG}
                alt="Cozy interior of Cafe Carissa with warm lighting and rustic decor"
                className="w-full h-[420px] object-cover rounded-2xl shadow-cafe-lg"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -right-4 bg-cafe-green text-cafe-offwhite px-5 py-3 rounded-xl shadow-cafe-md">
                <p className="font-serif text-sm italic">
                  &ldquo;more than just a cafe&rdquo;
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Gold Divider ── */}
      <div className="gold-divider" aria-hidden="true" />

      {/* ── Featured Items ── */}
      <section
        className="section-padding bg-cafe-green"
        aria-labelledby="featured-heading"
      >
        <div className="container-cafe">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
          >
            <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-cafe-gold/70 mb-3">
              Handpicked for You
            </p>
            <h2
              id="featured-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-cafe-offwhite"
            >
              Our Favourites
            </h2>
            <div className="gold-divider w-20 mt-5 mx-auto" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {featuredItems.map((item, i) => (
              <motion.article
                key={item.name}
                variants={itemVariants}
                className="bg-cafe-card rounded-2xl overflow-hidden shadow-cafe-md hover:-translate-y-2 hover:shadow-cafe-lg transition-all duration-300"
                data-ocid={`featured.item.${i + 1}`}
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={`${item.name} — Cafe Carissa`}
                    className="w-full h-52 object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-cafe-gold text-cafe-dark text-[11px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide">
                    {item.tag}
                  </span>
                  <span
                    className="absolute top-3 right-3 w-4 h-4 rounded-full bg-green-500 border-2 border-white"
                    title="Vegetarian"
                    aria-label="Vegetarian"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold text-cafe-dark mb-1.5">
                    {item.name}
                  </h3>
                  <p className="font-sans text-sm text-cafe-dark/65 leading-relaxed mb-4">
                    {item.desc}
                  </p>
                  <p className="font-sans font-bold text-cafe-gold text-lg">
                    {item.price}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 border-2 border-cafe-gold text-cafe-gold font-sans font-semibold px-7 py-3 rounded-full hover:bg-cafe-gold hover:text-cafe-dark transition-all duration-200 text-sm"
              data-ocid="featured.view_menu.button"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* ── Gold Divider ── */}
      <div className="gold-divider" aria-hidden="true" />

      {/* ── Testimonials ── */}
      <section
        className="section-padding bg-cafe-cream"
        aria-labelledby="testimonials-heading"
      >
        <div className="container-cafe">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
          >
            <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-cafe-gold mb-3">
              Guest Reviews
            </p>
            <h2
              id="testimonials-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-cafe-green"
            >
              What Our Guests Say
            </h2>
            <div className="gold-divider w-20 mt-5 mx-auto" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {testimonials.map((t, i) => (
              <motion.article
                key={t.name}
                variants={itemVariants}
                className="bg-white/80 backdrop-blur-sm border border-cafe-gold/20 rounded-2xl p-7 shadow-cafe-sm hover:shadow-cafe-md transition-all duration-300"
                data-ocid={`testimonials.item.${i + 1}`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
                  {["s1", "s2", "s3", "s4", "s5"].map((sk) => (
                    <Star
                      key={sk}
                      size={16}
                      className="text-cafe-gold fill-cafe-gold"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="font-serif italic text-cafe-dark/80 text-base leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-cafe-green flex items-center justify-center shrink-0">
                    <span className="font-serif text-cafe-gold text-sm font-bold">
                      {t.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-sans font-semibold text-cafe-dark text-sm">
                      {t.name}
                    </p>
                    <p className="font-sans text-cafe-dark/50 text-xs">
                      {t.role}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Gold Divider ── */}
      <div className="gold-divider" aria-hidden="true" />

      {/* ── Photo Gallery ── */}
      <section
        className="section-padding bg-cafe-cream"
        aria-labelledby="gallery-heading"
      >
        <div className="container-cafe">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
          >
            <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-cafe-gold mb-3">
              Gallery
            </p>
            <h2
              id="gallery-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-cafe-green"
            >
              Moments at Carissa
            </h2>
            <div className="gold-divider w-20 mt-5 mx-auto" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.src}
                variants={itemVariants}
                className="overflow-hidden rounded-xl shadow-cafe-sm hover:shadow-cafe-md transition-shadow duration-300"
                data-ocid={`gallery.item.${i + 1}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-48 md:h-56 object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
