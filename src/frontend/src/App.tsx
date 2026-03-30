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
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  Calendar,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Gift,
  Loader2,
  MapPin,
  Menu,
  MessageSquare,
  Music,
  Phone,
  Play,
  Star,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
import { useSubmitContact } from "./hooks/useQueries";

type NavLink = { label: string; href: string };

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const COURSES = [
  {
    emoji: "🎸",
    name: "Guitar",
    desc: "Learn chords, strumming, fingerstyle & lead guitar techniques for all levels.",
    color: "amber",
  },
  {
    emoji: "🎹",
    name: "Keyboard",
    desc: "Master notes, scales, chords & your favorite songs from day one.",
    color: "purple",
  },
  {
    emoji: "🥁",
    name: "Drums",
    desc: "Build rhythm, explosive beats & total coordination on the kit.",
    color: "amber",
  },
  {
    emoji: "🎤",
    name: "Vocals",
    desc: "Develop pitch, breathing control & powerful singing techniques.",
    color: "purple",
  },
  {
    emoji: "🎶",
    name: "Ukulele",
    desc: "The perfect beginner instrument — easy, fun & incredibly rewarding.",
    color: "amber",
  },
];

const WHY_ITEMS = [
  { icon: <Award className="w-6 h-6" />, text: "Experienced Trainers" },
  {
    icon: <Users className="w-6 h-6" />,
    text: "Friendly Environment for Kids",
  },
  { icon: <Music className="w-6 h-6" />, text: "Stage Performances & Events" },
  { icon: <CheckCircle2 className="w-6 h-6" />, text: "Trinity Grade Exams" },
  { icon: <Star className="w-6 h-6" />, text: "Personalized Attention" },
  { icon: <Calendar className="w-6 h-6" />, text: "Flexible Batch Timings" },
];

const REVIEWS = [
  {
    text: "My child enjoys every class at Rock Jam! The teachers are amazing and patient.",
    author: "Priya Sharma",
    role: "Parent of 8-year-old student",
  },
  {
    text: "Best music school for kids! My son has grown so much in confidence since joining.",
    author: "Rajesh Patel",
    role: "Parent Review",
  },
  {
    text: "Very professional and friendly teaching. My daughter loves coming here every week!",
    author: "Sunita Reddy",
    role: "Satisfied Parent",
  },
];

const VIDEOS = [
  { label: "Student Performance", thumb: "🎸" },
  { label: "Kids Practice Session", thumb: "🥁" },
  { label: "Stage Performance", thumb: "🎤" },
];

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

function useFadeInRef() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("animate-fade-in-up", "opacity-100");
          el.classList.remove("opacity-0", "translate-y-8");
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useFadeInRef();
  return (
    <section
      id={id}
      ref={ref}
      className={`opacity-0 translate-y-8 transition-all duration-700 ${className ?? ""}`}
    >
      {children}
    </section>
  );
}

function SectionTitle({
  children,
  subtitle,
}: {
  children: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-14">
      <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 gradient-text-amber">
        {children}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className="flex justify-center mt-4">
        <div className="h-1 w-20 rounded-full bg-primary opacity-80" />
      </div>
    </div>
  );
}

// --- Navbar ---
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    scrollTo(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNav("#home")}
          className="flex items-center gap-2 cursor-pointer"
          data-ocid="nav.link"
        >
          <span className="text-2xl">🎸</span>
          <span className="font-heading font-extrabold text-xl tracking-tight gradient-text-amber">
            Rock Jam
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-[-3px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all hover:after:w-full"
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button
            onClick={() => handleNav("#contact")}
            className="bg-primary text-primary-foreground font-bold hover:opacity-90 glow-amber"
            data-ocid="nav.primary_button"
          >
            Enroll Now
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden p-2 text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/98 backdrop-blur-md border-b border-border overflow-hidden"
          >
            <ul className="px-4 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                    className="block py-2 text-base font-medium hover:text-primary transition-colors"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Button
                  onClick={() => handleNav("#contact")}
                  className="w-full bg-primary text-primary-foreground font-bold"
                  data-ocid="nav.primary_button"
                >
                  Enroll Now
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// --- Hero Section ---
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1400x700.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-background/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-6 text-sm text-primary font-medium">
            <span>🎓</span> Trinity College London Certified
          </div>

          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight mb-4">
            <span className="gradient-text-amber">Rock Jam</span>
            <br />
            <span className="text-foreground">School of Music</span>
          </h1>

          <p className="text-2xl md:text-3xl font-heading font-bold gradient-text-purple mb-6">
            Learn • Play • Shine
          </p>

          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
            Where passion meets performance! Professional music training for
            ages 6 and above.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground font-bold text-lg px-8 py-6 animate-pulse-glow hover:opacity-90"
              onClick={() => scrollTo("#contact")}
              data-ocid="hero.primary_button"
            >
              <Gift className="w-5 h-5 mr-2" />
              Book Free Demo Class
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-foreground/30 text-foreground font-bold text-lg px-8 py-6 hover:bg-foreground/10"
              asChild
              data-ocid="hero.secondary_button"
            >
              <a href="tel:8106242271">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              { icon: "🎸", label: "Guitar" },
              { icon: "🎹", label: "Keyboard" },
              { icon: "🥁", label: "Drums" },
              { icon: "🎤", label: "Vocals" },
              { icon: "🎶", label: "Ukulele" },
            ].map((inst) => (
              <div
                key={inst.label}
                className="flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2 text-sm font-medium"
              >
                <span className="text-lg">{inst.icon}</span>
                <span>{inst.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
      >
        <ChevronRight className="w-6 h-6 text-primary rotate-90" />
      </motion.div>
    </section>
  );
}

// --- Summer Camp Banner ---
function SummerCampBanner() {
  return (
    <section
      className="relative overflow-hidden"
      data-ocid="summer_camp.section"
    >
      <div
        className="relative min-h-[280px] md:min-h-[360px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/generated/summer-camp-banner.dim_1200x400.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-background/65" />
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-block bg-primary/20 border-2 border-primary rounded-2xl px-8 py-6 backdrop-blur-sm">
              <p className="text-5xl mb-3">🌞</p>
              <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-foreground mb-2">
                Summer Music Camp
              </h2>
              <p className="text-xl font-semibold text-primary mb-6">
                Limited Seats Available — Enroll Today!
              </p>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground font-bold text-lg px-10 py-6 glow-amber hover:opacity-90"
                onClick={() => scrollTo("#contact")}
                data-ocid="summer_camp.primary_button"
              >
                Enroll Now <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// --- About Section ---
function AboutSection() {
  return (
    <Section id="about" className="section-padding max-w-7xl mx-auto">
      <SectionTitle subtitle="Music is expression, confidence, and creativity">
        About Us
      </SectionTitle>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            At Rock Jam School of Music, we believe music is not just learning
            notes — it's about expression, confidence, and creativity. We guide
            every student from their very first chord to a stage-ready
            performance.
          </p>

          <ul className="space-y-4 mb-8">
            {[
              "Build strong musical foundation",
              "Develop stage confidence",
              "Encourage creativity in kids & adults",
              "Provide professional training with fun learning",
            ].map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground font-medium">{point}</span>
              </li>
            ))}
          </ul>

          <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/30 rounded-lg px-4 py-2 text-secondary">
            <Award className="w-5 h-5" />
            <span className="font-semibold text-sm">
              Trinity College London Syllabus
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {[
            {
              icon: <Users className="w-6 h-6" />,
              label: "Age Group",
              value: "6 Years & Above",
              color: "amber",
            },
            {
              icon: <Calendar className="w-6 h-6" />,
              label: "Class Days",
              value: "Mon • Wed • Fri • Sat",
              color: "purple",
            },
            {
              icon: <Gift className="w-6 h-6" />,
              label: "Free Demo",
              value: "Demo Class Available!",
              color: "amber",
            },
            {
              icon: <MapPin className="w-6 h-6" />,
              label: "Location",
              value: "Aditya Empress Clubhouse, 1F",
              color: "purple",
            },
          ].map((card) => (
            <div
              key={card.label}
              className={`card-dark rounded-xl p-5 flex items-center gap-4 border transition-transform hover:-translate-y-0.5 ${
                card.color === "amber"
                  ? "border-primary/20"
                  : "border-secondary/20"
              }`}
            >
              <div
                className={`rounded-lg p-2 ${
                  card.color === "amber"
                    ? "bg-primary/15 text-primary"
                    : "bg-secondary/15 text-secondary"
                }`}
              >
                {card.icon}
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">
                  {card.label}
                </p>
                <p className="font-semibold text-foreground">{card.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// --- Courses Section ---
function CoursesSection() {
  return (
    <Section id="courses" className="section-padding bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="From beginner to stage-ready — we've got you covered">
          Our Courses
        </SectionTitle>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.map((course, i) => (
            <motion.div
              key={course.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              data-ocid={`courses.item.${i + 1}`}
            >
              <div
                className={`card-dark rounded-2xl p-7 h-full flex flex-col border transition-all duration-300 hover:scale-[1.02] ${
                  course.color === "amber"
                    ? "hover:border-primary/40 hover:shadow-amber"
                    : "hover:border-secondary/40 hover:shadow-purple"
                }`}
              >
                <div className="text-5xl mb-4">{course.emoji}</div>
                <h3 className="font-heading text-2xl font-bold mb-3">
                  {course.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                  {course.desc}
                </p>
                <button
                  type="button"
                  className={`mt-6 flex items-center gap-1 text-sm font-semibold transition-colors ${
                    course.color === "amber"
                      ? "text-primary hover:text-primary/80"
                      : "text-secondary hover:text-secondary/80"
                  }`}
                  onClick={() => scrollTo("#contact")}
                >
                  Book a Demo <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// --- Why Choose Section ---
function WhyChooseSection() {
  return (
    <Section id="why" className="section-padding max-w-7xl mx-auto">
      <SectionTitle subtitle="What sets Rock Jam apart from the rest">
        Why Choose Rock Jam?
      </SectionTitle>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {WHY_ITEMS.map((item, i) => (
          <motion.div
            key={item.text}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            viewport={{ once: true }}
            className="card-dark rounded-xl p-6 flex items-center gap-4 border border-border hover:border-primary/30 transition-all hover:-translate-y-1"
          >
            <div className="bg-primary/15 text-primary rounded-lg p-3 flex-shrink-0">
              {item.icon}
            </div>
            <span className="font-semibold text-foreground">{item.text}</span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

// --- Gallery Section ---
function GallerySection() {
  return (
    <Section id="gallery" className="section-padding bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Watch our students perform and grow">
          Gallery & Performances
        </SectionTitle>

        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          {VIDEOS.map((video, i) => (
            <motion.div
              key={video.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              viewport={{ once: true }}
              data-ocid={`gallery.item.${i + 1}`}
            >
              <div className="card-dark rounded-2xl overflow-hidden border border-border group cursor-pointer hover:border-primary/40 transition-all">
                <div className="relative aspect-video bg-gradient-to-br from-muted to-background flex items-center justify-center">
                  <span className="text-7xl opacity-30 group-hover:opacity-50 transition-opacity">
                    {video.thumb}
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center group-hover:bg-primary/40 transition-all">
                      <Play className="w-7 h-7 text-primary fill-primary ml-1" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-semibold text-sm">{video.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Coming soon
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-sm">
          📱 Videos coming soon — follow us for updates!
        </p>
      </div>
    </Section>
  );
}

// --- Reviews Section ---
function ReviewsSection() {
  return (
    <Section id="reviews" className="section-padding max-w-7xl mx-auto">
      <SectionTitle subtitle="Hear from the parents of our students">
        What Parents Say
      </SectionTitle>

      <div className="grid sm:grid-cols-3 gap-6">
        {REVIEWS.map((review, i) => (
          <motion.div
            key={review.author}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            viewport={{ once: true }}
            data-ocid={`reviews.item.${i + 1}`}
          >
            <div className="card-dark rounded-2xl p-6 h-full flex flex-col border border-border hover:border-secondary/40 transition-all hover:-translate-y-1">
              <div className="flex gap-1 mb-4">
                {STAR_KEYS.map((k) => (
                  <Star key={k} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed italic flex-1">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold">
                  {review.author[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm">{review.author}</p>
                  <p className="text-xs text-muted-foreground">{review.role}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

// --- Location Section ---
function LocationSection() {
  return (
    <Section id="location" className="section-padding bg-muted/20">
      <div className="max-w-5xl mx-auto">
        <SectionTitle subtitle="Visit us at our music studio">
          Find Us
        </SectionTitle>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="card-dark rounded-xl p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="bg-primary/15 text-primary rounded-lg p-3">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Our Address</p>
                  <p className="text-muted-foreground">
                    Aditya Empress Clubhouse,
                    <br />
                    1st Floor
                  </p>
                </div>
              </div>
            </div>

            <div className="card-dark rounded-xl p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="bg-primary/15 text-primary rounded-lg p-3">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Phone / WhatsApp</p>
                  <a
                    href="tel:8106242271"
                    className="text-primary font-bold text-lg hover:underline"
                    data-ocid="location.link"
                  >
                    8106242271
                  </a>
                </div>
              </div>
            </div>

            <div className="card-dark rounded-xl p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="bg-primary/15 text-primary rounded-lg p-3">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Class Schedule</p>
                  <p className="text-muted-foreground">Mon • Wed • Fri • Sat</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card-dark rounded-2xl overflow-hidden border border-border h-80">
            <iframe
              title="Rock Jam Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5!2d78.3960!3d17.4374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI2JzE1LjAiTiA3OMKwMjMnNDUuNiJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

// --- Contact Section ---
function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [instrument, setInstrument] = useState("");
  const [message, setMessage] = useState("");
  const [nameErr, setNameErr] = useState("");
  const [phoneErr, setPhoneErr] = useState("");
  const [instrumentErr, setInstrumentErr] = useState("");

  const { mutate, isPending } = useSubmitContact();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;
    setNameErr("");
    setPhoneErr("");
    setInstrumentErr("");

    if (!name.trim()) {
      setNameErr("Name is required");
      valid = false;
    }
    if (!phone.trim()) {
      setPhoneErr("Phone is required");
      valid = false;
    }
    if (!instrument) {
      setInstrumentErr("Please select an instrument");
      valid = false;
    }
    if (!valid) return;

    mutate(
      { name, phone, instrument, message },
      {
        onSuccess: () => {
          toast.success("🎸 Request submitted! We'll contact you shortly.");
          setName("");
          setPhone("");
          setInstrument("");
          setMessage("");
        },
        onError: () => toast.error("Something went wrong. Please try again."),
      },
    );
  };

  return (
    <Section id="contact" className="section-padding max-w-5xl mx-auto">
      <SectionTitle subtitle="Book your free demo class or ask us anything">
        Contact Us
      </SectionTitle>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="card-dark rounded-2xl p-8 border border-border">
          <h3 className="font-heading text-xl font-bold mb-6">
            Send a Message
          </h3>
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <Label htmlFor="contact-name" className="text-sm mb-1.5 block">
                Full Name *
              </Label>
              <Input
                id="contact-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="bg-muted/50"
                data-ocid="contact.input"
              />
              {nameErr && (
                <p
                  className="text-destructive text-xs mt-1"
                  data-ocid="contact.error_state"
                >
                  {nameErr}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="contact-phone" className="text-sm mb-1.5 block">
                Phone / WhatsApp *
              </Label>
              <Input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Your phone number"
                className="bg-muted/50"
                data-ocid="contact.input"
              />
              {phoneErr && (
                <p
                  className="text-destructive text-xs mt-1"
                  data-ocid="contact.error_state"
                >
                  {phoneErr}
                </p>
              )}
            </div>

            <div>
              <Label className="text-sm mb-1.5 block">
                Instrument of Interest *
              </Label>
              <Select value={instrument} onValueChange={setInstrument}>
                <SelectTrigger
                  className="bg-muted/50"
                  data-ocid="contact.select"
                >
                  <SelectValue placeholder="Select an instrument" />
                </SelectTrigger>
                <SelectContent>
                  {["Guitar", "Keyboard", "Drums", "Vocals", "Ukulele"].map(
                    (inst) => (
                      <SelectItem key={inst} value={inst}>
                        {inst}
                      </SelectItem>
                    ),
                  )}
                </SelectContent>
              </Select>
              {instrumentErr && (
                <p
                  className="text-destructive text-xs mt-1"
                  data-ocid="contact.error_state"
                >
                  {instrumentErr}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="contact-message" className="text-sm mb-1.5 block">
                Message (optional)
              </Label>
              <Textarea
                id="contact-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Any questions or special requests?"
                rows={3}
                className="bg-muted/50 resize-none"
                data-ocid="contact.textarea"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isPending}
              className="w-full bg-primary text-primary-foreground font-bold glow-amber hover:opacity-90"
              data-ocid="contact.submit_button"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <MessageSquare className="w-4 h-4 mr-2" /> Book Free Demo
                  Class
                </>
              )}
            </Button>
          </form>
        </div>

        <div className="flex flex-col gap-6">
          <div className="card-dark rounded-2xl p-8 border border-border">
            <h3 className="font-heading text-xl font-bold mb-6">
              Reach Us Directly
            </h3>
            <div className="flex flex-col gap-4">
              <a
                href="https://wa.me/918106242271"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-green-600/20 border border-green-600/40 hover:bg-green-600/30 text-green-400 rounded-xl px-5 py-4 font-semibold transition-all"
                data-ocid="contact.link"
              >
                <SiWhatsapp className="w-6 h-6" />
                WhatsApp: 8106242271
              </a>
              <a
                href="tel:8106242271"
                className="flex items-center gap-3 bg-primary/15 border border-primary/30 hover:bg-primary/25 text-primary rounded-xl px-5 py-4 font-semibold transition-all"
                data-ocid="contact.link"
              >
                <Phone className="w-6 h-6" />
                Call Now: 8106242271
              </a>
            </div>
          </div>

          <div className="card-dark rounded-2xl p-8 border border-secondary/20">
            <h3 className="font-heading text-xl font-bold mb-4 gradient-text-purple">
              🚀 Join Today!
            </h3>
            <p className="text-muted-foreground mb-4">
              Limited seats available. Start your musical journey with Rock Jam
              — where every student gets the spotlight!
            </p>
            <ul className="space-y-2">
              {[
                "Free Demo Class",
                "Flexible Timings",
                "Trinity Certified",
                "Age 6+",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

// --- Payment Section ---
function PaymentSection() {
  return (
    <Section id="payment" className="section-padding bg-muted/20">
      <div className="max-w-3xl mx-auto">
        <SectionTitle subtitle="Simple and transparent fee structure">
          Fees & Payment
        </SectionTitle>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="card-dark rounded-2xl p-8 border border-primary/20 text-center">
            <div className="text-5xl mb-4">📱</div>
            <h3 className="font-heading text-xl font-bold mb-2">
              UPI Accepted
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Pay conveniently via any UPI app. Scan the QR code to pay.
            </p>
            <div className="bg-white rounded-2xl p-6 mx-auto w-40 h-40 flex items-center justify-center">
              <div className="text-center">
                <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 text-xs">QR Code</p>
                <p className="text-gray-400 text-xs">Coming Soon</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Scan to Pay via UPI
            </p>
          </div>

          <div className="card-dark rounded-2xl p-8 border border-secondary/20 flex flex-col justify-center">
            <div className="text-5xl mb-4">💳</div>
            <h3 className="font-heading text-xl font-bold mb-4">
              Monthly Fee Structure
            </h3>
            <ul className="space-y-3">
              {[
                "Monthly subscription model",
                "UPI / Bank transfer accepted",
                "Flexible payment dates",
                "No hidden charges",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <Button
              className="mt-6 bg-secondary text-secondary-foreground font-bold hover:opacity-90 glow-purple"
              onClick={() => scrollTo("#contact")}
              data-ocid="payment.primary_button"
            >
              Ask About Fees
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}

// --- Footer ---
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-card border-t border-border py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🎸</span>
              <span className="font-heading font-extrabold text-xl gradient-text-amber">
                Rock Jam
              </span>
            </div>
            <p className="text-muted-foreground text-sm">
              School of Music — Where passion meets performance!
            </p>
            <p className="text-muted-foreground text-sm mt-1 font-semibold">
              Learn • Play • Shine
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>📍 Aditya Empress Clubhouse, 1st Floor</p>
              <p>
                📞{" "}
                <a
                  href="tel:8106242271"
                  className="text-primary hover:underline"
                  data-ocid="footer.link"
                >
                  8106242271
                </a>
              </p>
              <p>📅 Mon • Wed • Fri • Sat</p>
              <a
                href="https://wa.me/918106242271"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
                data-ocid="footer.link"
              >
                <SiWhatsapp className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted-foreground text-xs">
            © {year} Rock Jam School of Music. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-right" />
      <Navbar />
      <main>
        <HeroSection />
        <SummerCampBanner />
        <AboutSection />
        <CoursesSection />
        <WhyChooseSection />
        <GallerySection />
        <ReviewsSection />
        <LocationSection />
        <ContactSection />
        <PaymentSection />
      </main>
      <Footer />
    </div>
  );
}
