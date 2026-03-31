import { Link } from "@tanstack/react-router";
import { Calendar, Clock } from "lucide-react";
import { type Variants, motion } from "motion/react";
import { SiInstagram } from "react-icons/si";

const EVENTS_BG =
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1400&q=80";

const pastEvents = [
  {
    title: "Open Mic Night",
    date: "March 15, 2024",
    time: "7:00 PM – 10:00 PM",
    desc: "An enchanting evening of live music, spoken word, and poetry at Cafe Carissa. Talented local artists took the stage.",
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Latte Art Workshop",
    date: "February 10, 2024",
    time: "11:00 AM – 1:00 PM",
    desc: "Learn the craft of creating beautiful latte art with our expert baristas. Participants took home their own creations.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 },
  },
};

export default function Events() {
  return (
    <main>
      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${EVENTS_BG})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/60"
          aria-hidden="true"
        />
        <div className="relative z-10 text-center px-4">
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-cafe-gold/80 mb-3">
            Live at Cafe Carissa
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cafe-gold">
            What's On
          </h1>
          <p className="font-sans text-cafe-offwhite/80 mt-3 text-sm">
            Events, workshops, and more
          </p>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section
        className="section-padding bg-cafe-cream"
        aria-labelledby="upcoming-heading"
      >
        <div className="container-cafe">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
          >
            <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-cafe-gold mb-3">
              Coming Up
            </p>
            <h2
              id="upcoming-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-cafe-green"
            >
              Upcoming Events
            </h2>
            <div className="gold-divider w-20 mt-5 mx-auto" />
          </motion.div>

          {/* Coming Soon Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-lg mx-auto bg-cafe-green rounded-3xl p-10 text-center shadow-cafe-lg"
            data-ocid="events.coming_soon.card"
          >
            {/* Coffee Cup SVG Icon */}
            <div
              className="w-20 h-20 mx-auto mb-6"
              role="img"
              aria-label="Coffee cup illustration"
            >
              <svg
                viewBox="0 0 80 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                aria-hidden="true"
              >
                <title>Coffee cup</title>
                <path
                  d="M15 25h50l-6 30H21L15 25z"
                  stroke="#D4AF37"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M55 25c4 0 10 2 10 8s-6 8-10 8"
                  stroke="#D4AF37"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M32 12c0-4 4-6 4-10"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.6"
                />
                <path
                  d="M40 14c0-4 4-6 4-10"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.6"
                />
                <line
                  x1="13"
                  y1="57"
                  x2="67"
                  y2="57"
                  stroke="#D4AF37"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h3 className="font-serif text-2xl md:text-3xl font-bold text-cafe-gold mb-3">
              Something Exciting
              <br />
              is Coming!
            </h3>
            <p className="font-sans text-cafe-offwhite/75 text-sm leading-relaxed mb-8">
              We're planning some amazing events at Cafe Carissa. Stay tuned and
              follow us on Instagram for live updates and announcements.
            </p>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 btn-gold"
              data-ocid="events.instagram.button"
            >
              <SiInstagram size={16} aria-hidden="true" />
              Follow on Instagram
            </a>
          </motion.div>
        </div>
      </section>

      {/* Gold Divider */}
      <div className="gold-divider" aria-hidden="true" />

      {/* Past Events */}
      <section
        className="section-padding bg-cafe-cream"
        aria-labelledby="past-events-heading"
      >
        <div className="container-cafe">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
          >
            <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-cafe-gold mb-3">
              Memories
            </p>
            <h2
              id="past-events-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-cafe-green"
            >
              Past Events
            </h2>
            <div className="gold-divider w-20 mt-5 mx-auto" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            {pastEvents.map((event, i) => (
              <motion.article
                key={event.title}
                variants={itemVariants}
                className="bg-cafe-card rounded-2xl overflow-hidden shadow-cafe-md hover:shadow-cafe-lg transition-all duration-300 hover:-translate-y-1"
                data-ocid={`events.past.item.${i + 1}`}
              >
                <div className="relative">
                  <img
                    src={event.image}
                    alt={`${event.title} at Cafe Carissa`}
                    className="w-full h-52 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-cafe-gold text-cafe-dark px-3 py-1.5 rounded-lg text-xs font-semibold font-sans">
                    Past Event
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-cafe-dark mb-3">
                    {event.title}
                  </h3>
                  <div className="flex flex-col gap-1.5 mb-4">
                    <div className="flex items-center gap-2 text-cafe-gold">
                      <Calendar size={14} aria-hidden="true" />
                      <span className="font-sans text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-cafe-gold">
                      <Clock size={14} aria-hidden="true" />
                      <span className="font-sans text-sm">{event.time}</span>
                    </div>
                  </div>
                  <p className="font-sans text-sm text-cafe-dark/65 leading-relaxed">
                    {event.desc}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-cafe-green section-padding">
        <div className="container-cafe text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl font-bold text-cafe-gold mb-4">
              Want to Host an Event?
            </h2>
            <p className="font-sans text-cafe-offwhite/75 text-base mb-8 max-w-md mx-auto leading-relaxed">
              Get in touch with us to discuss hosting your next event at Cafe
              Carissa — birthdays, workshops, corporate gatherings, and more.
            </p>
            <Link
              to="/contact"
              className="btn-gold inline-flex items-center"
              data-ocid="events.contact.button"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
