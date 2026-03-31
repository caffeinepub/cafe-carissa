import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContactForm } from "@/hooks/useQueries";
import {
  Ban,
  CheckCircle,
  Clock,
  Facebook,
  Instagram,
  Loader2,
  MapPin,
  Phone,
} from "lucide-react";
import { type Variants, motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface FormValues {
  name: string;
  phone: string;
  message: string;
}

const infoCards = [
  {
    icon: MapPin,
    title: "Address",
    lines: ["Kasturi Complex, Shahapur,", "Cherapoli, Maharashtra 421601"],
    highlight: false,
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+91 98765 43210"],
    highlight: false,
  },
  {
    icon: Clock,
    title: "Opening Hours",
    lines: ["Mon – Sun", "8:00 AM – 10:00 PM"],
    highlight: false,
  },
  {
    icon: Ban,
    title: "Delivery",
    lines: ["No Home Delivery", "Dine-in & Takeaway Only"],
    highlight: true,
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Contact() {
  const [isSuccess, setIsSuccess] = useState(false);
  const submitMutation = useSubmitContactForm();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    try {
      await submitMutation.mutateAsync(data);
      setIsSuccess(true);
      reset();
      toast.success("Message sent! We'll get back to you soon.");
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden bg-cafe-green">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=80)",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 text-center px-4">
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-cafe-gold/80 mb-3">
            Come Find Us
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cafe-gold">
            Visit Us
          </h1>
          <p className="font-sans text-cafe-offwhite/80 mt-3 text-sm">
            We'd love to see you at Cafe Carissa
          </p>
        </div>
      </section>

      {/* Info Cards + Form */}
      <section
        className="section-padding bg-cafe-cream"
        aria-labelledby="contact-info-heading"
      >
        <div className="container-cafe">
          {/* Info Cards Row */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16"
          >
            {infoCards.map((card, i) => (
              <motion.div
                key={card.title}
                variants={itemVariants}
                className={`rounded-2xl p-6 shadow-cafe-sm text-center ${
                  card.highlight
                    ? "bg-cafe-peach border border-cafe-gold/30"
                    : "bg-cafe-card border border-cafe-gold/10"
                }`}
                data-ocid={`contact.info.card.${i + 1}` as string}
              >
                <div
                  className={`w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center ${
                    card.highlight ? "bg-cafe-dark/10" : "bg-cafe-green/10"
                  }`}
                >
                  <card.icon
                    size={22}
                    className={
                      card.highlight ? "text-cafe-dark" : "text-cafe-green"
                    }
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-sans font-semibold text-cafe-dark text-sm uppercase tracking-wide mb-2">
                  {card.title}
                </h3>
                {card.lines.map((line) => (
                  <p
                    key={line}
                    className={`font-sans text-sm leading-relaxed ${
                      card.highlight
                        ? "text-cafe-dark font-semibold"
                        : "text-cafe-dark/70"
                    }`}
                  >
                    {line}
                  </p>
                ))}
              </motion.div>
            ))}
          </motion.div>

          {/* Map + Form Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Google Map */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-2xl font-bold text-cafe-green mb-5">
                Find Us on the Map
              </h2>
              <div className="rounded-2xl overflow-hidden shadow-cafe-md border border-cafe-gold/10">
                <iframe
                  src="https://maps.google.com/maps?q=Shahapur+Thane+Maharashtra+India&t=m&z=13&output=embed"
                  width="100%"
                  height="380"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Cafe Carissa location map — Shahapur, Maharashtra"
                />
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h3 className="font-serif text-lg font-semibold text-cafe-dark mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 bg-cafe-card border border-cafe-gold/20 text-cafe-dark hover:bg-cafe-gold hover:border-cafe-gold transition-all duration-200 px-5 py-3 rounded-full font-sans text-sm font-medium min-h-[48px]"
                    aria-label="Follow Cafe Carissa on Instagram"
                  >
                    <Instagram size={16} aria-hidden="true" />
                    Instagram
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 bg-cafe-card border border-cafe-gold/20 text-cafe-dark hover:bg-cafe-gold hover:border-cafe-gold transition-all duration-200 px-5 py-3 rounded-full font-sans text-sm font-medium min-h-[48px]"
                    aria-label="Follow Cafe Carissa on Facebook"
                  >
                    <Facebook size={16} aria-hidden="true" />
                    Facebook
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-2xl font-bold text-cafe-green mb-2">
                Send Us a Message
              </h2>
              <p className="font-sans text-cafe-dark/60 text-sm mb-6">
                Have a question or want to make a group reservation? We'll get
                back to you shortly.
              </p>

              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center bg-cafe-card rounded-2xl p-12 text-center border border-cafe-gold/20 shadow-cafe-sm"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle
                    size={48}
                    className="text-cafe-gold mb-4"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-xl font-bold text-cafe-green mb-2">
                    Message Sent!
                  </h3>
                  <p className="font-sans text-cafe-dark/60 text-sm mb-6">
                    Thank you for reaching out. We'll get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="btn-gold text-sm"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="bg-cafe-card rounded-2xl p-8 border border-cafe-gold/10 shadow-cafe-sm space-y-5"
                  noValidate
                >
                  <div>
                    <Label
                      htmlFor="contact-name"
                      className="font-sans text-sm font-medium text-cafe-dark mb-1.5 block"
                    >
                      Your Name
                    </Label>
                    <Input
                      id="contact-name"
                      type="text"
                      placeholder="Priya Sharma"
                      className="font-sans bg-white border-cafe-gold/25 focus:border-cafe-gold placeholder:text-cafe-dark/35 text-cafe-dark min-h-[48px]"
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      data-ocid="contact.name.input"
                      {...register("name", {
                        required: "Please enter your name",
                        minLength: { value: 2, message: "Name is too short" },
                      })}
                    />
                    {errors.name && (
                      <p
                        className="font-sans text-red-500 text-xs mt-1"
                        role="alert"
                        data-ocid="contact.name.error_state"
                      >
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="contact-phone"
                      className="font-sans text-sm font-medium text-cafe-dark mb-1.5 block"
                    >
                      Phone Number
                    </Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="font-sans bg-white border-cafe-gold/25 focus:border-cafe-gold placeholder:text-cafe-dark/35 text-cafe-dark min-h-[48px]"
                      aria-required="true"
                      aria-invalid={!!errors.phone}
                      data-ocid="contact.phone.input"
                      {...register("phone", {
                        required: "Please enter your phone number",
                        pattern: {
                          value: /^[+\d\s\-()]{7,15}$/,
                          message: "Please enter a valid phone number",
                        },
                      })}
                    />
                    {errors.phone && (
                      <p
                        className="font-sans text-red-500 text-xs mt-1"
                        role="alert"
                        data-ocid="contact.phone.error_state"
                      >
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="contact-message"
                      className="font-sans text-sm font-medium text-cafe-dark mb-1.5 block"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="contact-message"
                      placeholder="Tell us how we can help you..."
                      rows={4}
                      className="font-sans bg-white border-cafe-gold/25 focus:border-cafe-gold placeholder:text-cafe-dark/35 text-cafe-dark resize-none"
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      data-ocid="contact.message.textarea"
                      {...register("message", {
                        required: "Please enter a message",
                        minLength: {
                          value: 10,
                          message: "Message is too short",
                        },
                      })}
                    />
                    {errors.message && (
                      <p
                        className="font-sans text-red-500 text-xs mt-1"
                        role="alert"
                        data-ocid="contact.message.error_state"
                      >
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={submitMutation.isPending}
                    className="w-full bg-cafe-gold hover:bg-cafe-gold/90 text-cafe-dark font-sans font-semibold min-h-[48px] rounded-full text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                    data-ocid="contact.form.submit_button"
                  >
                    {submitMutation.isPending ? (
                      <>
                        <Loader2
                          className="mr-2 h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>

                  {submitMutation.isError && (
                    <p
                      className="font-sans text-red-500 text-xs text-center"
                      role="alert"
                      data-ocid="contact.form.error_state"
                    >
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
