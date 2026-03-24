import { Link } from "react-router";
import {
  Shield,
  Users,
  Award,
  Scale,
  Target,
  Eye,
  Heart,
  Handshake,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import firm from "../../../assests/firm.avif";

const ABOUT_IMG =
  firm ||
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2clMjBvZiUyMGxhd3klMjBmaXJtfGVufDB8fHx8MTc3MjYyNjE0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const values = [
  {
    icon: Shield,
    title: "Integrity",
    desc: "Upholding the highest ethical standards in every matter we handle.",
  },
  {
    icon: Users,
    title: "Client First",
    desc: "Your interests are at the centre of every decision we make.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "Pursuing the highest quality of legal service and counsel.",
  },
  {
    icon: Scale,
    title: "Justice",
    desc: "Committed to fair and equitable outcomes for all our clients.",
  },
  {
    icon: Heart,
    title: "Compassion",
    desc: "Understanding the human element behind every legal challenge.",
  },
  {
    icon: Handshake,
    title: "Collaboration",
    desc: "Working together with clients as true partners in every case.",
  },
];

const timeline = [
  {
    year: "2008",
    title: "Firm Founded",
    desc: "katenathan & Partners was established in Aba, Abia State.",
  },
  {
    year: "2012",
    title: "Expanded Practice",
    desc: "Added Corporate & Commercial Law and ADR to our services.",
  },
  {
    year: "2016",
    title: "Major Milestones",
    desc: "Surpassed 1,000 successful cases and expanded our team.",
  },
  {
    year: "2020",
    title: "Digital Transformation",
    desc: "Embraced technology for virtual consultations and case management.",
  },
  {
    year: "2024",
    title: "Regional Recognition",
    desc: "Recognized as a leading law firm in Southeastern Nigeria.",
  },
];

const memberships = [
  "Nigerian Bar Association (NBA)",
  "International Bar Association (IBA)",
  "Chartered Institute of Arbitrators (Nigeria Branch)",
  "Abia State Bar Association",
];

export function AboutPage() {
  return (
    <div className="pb-16 lg:pb-0">
      {/* Hero */}
      <section className="bg-navy pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold text-sm tracking-widest uppercase mb-3">
            Our Story
          </p>
          <h1 className="text-white mb-4">About katenathan & Partners</h1>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
            A legacy of trusted legal representation rooted in integrity,
            justice, and unwavering commitment to our clients.
          </p>
        </div>
      </section>

      {/* Firm Story */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold text-sm tracking-widest uppercase mb-3">
                Our History
              </p>
              <h2 className="text-navy mb-6">The Firm Story</h2>
              <div className="w-12 h-0.5 bg-gold mb-6" />
              <p className="text-muted-foreground leading-relaxed mb-4">
                katenathan & Partners was founded in 2008 with a clear mission:
                to provide accessible, high-quality legal services to
                individuals and businesses in Aba and across Nigeria. What began
                as a modest practice has grown into a respected firm known for
                its deep expertise and client-centric approach.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Over the years, our team has successfully represented clients in
                thousands of cases spanning civil litigation, criminal defence,
                corporate law, family matters, and real estate. Our growth
                reflects the trust our clients place in us and our unwavering
                commitment to justice.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, katenathan & Partners is staffed by a team of experienced
                barristers, solicitors, and legal professionals who bring
                passion, precision, and integrity to every case.
              </p>
            </div>
            <ImageWithFallback
              src={ABOUT_IMG}
              alt="Our team"
              className="w-full h-[450px] object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-navy rounded-lg p-10">
              <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center mb-6">
                <Target size={26} className="text-gold" />
              </div>
              <h3 className="text-white mb-4">Our Mission</h3>
              <p className="text-white/60 leading-relaxed">
                To provide exceptional legal representation that upholds the
                principles of justice, protects the rights of our clients, and
                contributes to the advancement of law and order in Nigeria. We
                are dedicated to being trusted advisors who deliver results with
                integrity.
              </p>
            </div>
            <div className="bg-navy rounded-lg p-10">
              <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center mb-6">
                <Eye size={26} className="text-gold" />
              </div>
              <h3 className="text-white mb-4">Our Vision</h3>
              <p className="text-white/60 leading-relaxed">
                To be the most trusted and respected law firm in Southeastern
                Nigeria, recognised for our commitment to excellence, innovation
                in legal practice, and our positive impact on the communities we
                serve. We aspire to set the standard for legal professionalism.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold text-sm tracking-widest uppercase mb-3">
              What Guides Us
            </p>
            <h2 className="text-navy">Core Values</h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-lg p-8 border border-border hover:border-gold hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-5">
                  <v.icon size={22} className="text-gold" />
                </div>
                <h4
                  className="text-navy mb-2"
                  style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
                >
                  {v.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold text-sm tracking-widest uppercase mb-3">
              Our Journey
            </p>
            <h2 className="text-navy">Milestones</h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
          </div>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gold/30" />
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                >
                  <div
                    className={`flex-1 ${i % 2 === 1 ? "md:text-left" : "md:text-right"}`}
                  >
                    <div className="bg-offwhite rounded-lg p-6 border border-border inline-block max-w-md">
                      <h4
                        className="text-navy mb-1"
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontWeight: 600,
                          fontSize: "1.1rem",
                        }}
                      >
                        {item.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <div
                    className="w-14 h-14 rounded-full bg-gold flex items-center justify-center text-navy shrink-0 z-10"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                    }}
                  >
                    {item.year}
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Memberships */}
      <section className="py-20 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold text-sm tracking-widest uppercase mb-3">
            Affiliations
          </p>
          <h2 className="text-white mb-12">Memberships & Associations</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {memberships.map((m) => (
              <div
                key={m}
                className="bg-white/5 border border-white/10 rounded-lg p-6"
              >
                <Award size={24} className="text-gold mx-auto mb-4" />
                <p className="text-white/80 text-sm">{m}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-gold to-[#D4B96A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-navy mb-6">Ready to Work With Us?</h2>
          <p className="text-navy/70 mb-8 max-w-lg mx-auto">
            Let our experienced team handle your legal matters with the
            dedication and expertise you deserve.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-navy text-white px-10 py-4 rounded-md hover:bg-charcoal transition-colors tracking-wide"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
