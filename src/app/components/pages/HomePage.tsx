import { Link } from "react-router";
import {
  Scale,
  Shield,
  Users,
  Award,
  Briefcase,
  Home,
  Handshake,
  Gavel,
  Heart,
  Building2,
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import ABOUT_IMG from "../../../assests/ebuka.jpeg";
import firm from "../../../assests/firm.avif";

const HERO_IMG = firm 
  
const trustStats = [
  { icon: Award, label: "Years of Experience", value: "18+" },
  { icon: Scale, label: "Successful Cases", value: "2,500+" },
  { icon: Briefcase, label: "Corporate Clients", value: "150+" },
  { icon: Shield, label: "Licensed & Certified", value: "NBA" },
];

const practiceAreas = [
  {
    icon: Gavel,
    title: "Civil Litigation",
    desc: "Expert representation in civil disputes, contract breaches, and torts with a proven track record.",
  },
  {
    icon: Building2,
    title: "Corporate & Commercial Law",
    desc: "Comprehensive legal solutions for businesses, from formation to complex transactions.",
  },
  {
    icon: Shield,
    title: "Criminal Defence",
    desc: "Vigorous defence of your rights with strategic legal counsel at every stage.",
  },
  {
    icon: Heart,
    title: "Family Law",
    desc: "Compassionate guidance through divorce, custody, and family-related legal matters.",
  },
  {
    icon: Home,
    title: "Property & Real Estate",
    desc: "Protecting your property interests with thorough due diligence and representation.",
  },
  {
    icon: Handshake,
    title: "Alternative Dispute Resolution",
    desc: "Efficient resolution through mediation and arbitration, saving time and resources.",
  },
];

const whyChooseUs = [
  {
    icon: Shield,
    title: "Integrity & Ethics",
    desc: "We uphold the highest ethical standards in every case we undertake.",
  },
  {
    icon: Users,
    title: "Client-Focused Strategy",
    desc: "Your goals drive our approach. We listen, strategize, and deliver.",
  },
  {
    icon: Award,
    title: "Experienced Legal Team",
    desc: "Our team brings decades of combined experience across multiple practice areas.",
  },
  {
    icon: Star,
    title: "Results-Driven Approach",
    desc: "We are committed to achieving the best possible outcomes for our clients.",
  },
];

const testimonials = [
  {
    name: "Chief Okonkwo E.",
    text: "katenathan & Partners handled our corporate restructuring with exceptional professionalism. Their attention to detail saved us from potential pitfalls.",
  },
  {
    name: "Mrs. Adaeze N.",
    text: "During one of the most difficult times in my life, this firm provided not just legal expertise but genuine compassion. I'm forever grateful.",
  },
  {
    name: "Engr. Chukwuma I.",
    text: "Their real estate legal team is outstanding. They navigated complex land disputes and secured our property rights efficiently.",
  },
];

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

function FadeInSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
    </div>
  );
}

export function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((p) => (p + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pb-16 lg:pb-0">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={HERO_IMG}
            alt="Law office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
          <div className="max-w-2xl">
            <h1
              className="text-white mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              Trusted Legal Representation in Aba & Across Nigeria
            </h1>
            <div className="w-16 h-0.5 bg-gold mb-6" />
            <p className="text-white/70 text-lg mb-10 leading-relaxed max-w-xl">
              At katenathan & Partners, we stand for integrity, justice, and
              excellence. Our team of seasoned legal professionals is committed
              to protecting your rights and delivering exceptional results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-gold text-navy px-8 py-3.5 rounded-md hover:bg-gold/90 transition-colors text-center tracking-wide"
              >
                Book a Consultation
              </Link>
              <Link
                to="/practice-areas"
                className="border border-white/30 text-white px-8 py-3.5 rounded-md hover:bg-white/10 transition-colors text-center tracking-wide"
              >
                View Practice Areas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {trustStats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                  <stat.icon size={22} className="text-gold" />
                </div>
                <div>
                  <div
                    className="text-navy"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 700,
                      fontSize: "1.5rem",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-xs tracking-wide">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-20 lg:py-28 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="relative h-[600px] w-[80%]">
                <ImageWithFallback
                  src={ABOUT_IMG}
                  alt="Our partners"
                  className="w-full h-full object-contain rounded-lg shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold/20 rounded-lg -z-10" />
              </div>
              <div>
                <p className="text-gold text-sm tracking-widest uppercase mb-3">
                  About Our Firm
                </p>
                <h2 className="text-navy mb-6">A Legacy of Legal Excellence</h2>
                <div className="w-12 h-0.5 bg-gold mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Founded in 2008, katenathan & Partners has grown to become one
                  of the most trusted law firms in Aba and across Southeastern
                  Nigeria. We combine deep legal knowledge with a client-first
                  approach to deliver outcomes that matter.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Our team of qualified barristers and solicitors brings
                  expertise across a wide range of practice areas, serving
                  individuals, families, and corporate clients with equal
                  dedication.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-gold hover:text-gold/80 transition-colors tracking-wide"
                >
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <p className="text-gold text-sm tracking-widest uppercase mb-3">
                What We Do
              </p>
              <h2 className="text-navy">Our Practice Areas</h2>
              <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
            </div>
          </FadeInSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceAreas.map((area) => (
              <FadeInSection key={area.title}>
                <div className="group bg-white border border-border rounded-lg p-8 hover:border-gold hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                    <area.icon size={24} className="text-gold" />
                  </div>
                  <h3 className="text-navy mb-3">{area.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {area.desc}
                  </p>
                  <Link
                    to="/practice-areas"
                    className="inline-flex items-center gap-1 text-gold text-sm hover:gap-2 transition-all"
                  >
                    Read More <ArrowRight size={14} />
                  </Link>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 lg:py-28 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <p className="text-gold text-sm tracking-widest uppercase mb-3">
                Our Difference
              </p>
              <h2 className="text-white">Why Choose Us</h2>
              <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
            </div>
          </FadeInSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item) => (
              <FadeInSection key={item.title}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
                    <item.icon size={26} className="text-gold" />
                  </div>
                  <h3
                    className="text-white mb-3"
                    style={{ fontSize: "1.15rem" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 lg:py-28 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <p className="text-gold text-sm tracking-widest uppercase mb-3">
                Testimonials
              </p>
              <h2 className="text-navy">What Our Clients Say</h2>
              <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
            </div>
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-8 lg:p-12 shadow-sm text-center relative min-h-[220px] flex flex-col justify-center">
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <p
                  className="text-navy"
                  style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
                >
                  {testimonials[currentTestimonial].name}
                </p>
              </div>
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  onClick={() =>
                    setCurrentTestimonial(
                      (p) =>
                        (p - 1 + testimonials.length) % testimonials.length,
                    )
                  }
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-gold hover:text-gold transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentTestimonial(i)}
                      className={`w-2.5 h-2.5 rounded-full transition-colors ${
                        i === currentTestimonial ? "bg-gold" : "bg-muted"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() =>
                    setCurrentTestimonial((p) => (p + 1) % testimonials.length)
                  }
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-gold hover:text-gold transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-gold to-[#D4B96A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInSection>
            <h2 className="text-navy mb-6">Need Legal Assistance?</h2>
            <p className="text-navy/70 mb-8 max-w-lg mx-auto">
              Our experienced legal team is ready to help. Book a consultation
              today and take the first step towards resolving your legal
              matters.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-navy text-white px-10 py-4 rounded-md hover:bg-charcoal transition-colors tracking-wide"
            >
              Schedule a Consultation Today
            </Link>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
}
