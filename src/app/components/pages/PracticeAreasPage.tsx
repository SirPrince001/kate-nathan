import { useState } from "react";
import { Link } from "react-router";
import {
  Gavel, Building2, Shield, Heart, Home, Handshake,
  ChevronDown, ChevronUp, ArrowRight, CheckCircle2,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const PRACTICE_IMG = "https://images.unsplash.com/photo-1687289133469-b2a07a13b78b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VydHJvb20lMjBqdXN0aWNlJTIwc2NhbGVzfGVufDF8fHx8MTc3MjU2ODEwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const areas = [
  {
    icon: Gavel,
    title: "Civil Litigation",
    overview: "Our civil litigation team provides expert representation in all types of civil disputes. We handle cases ranging from contract disputes to personal injury claims with strategic precision.",
    handles: ["Contract disputes & enforcement", "Tort claims & personal injury", "Debt recovery", "Land & boundary disputes", "Injunctions & restraining orders"],
    approach: "We take a thorough approach to civil litigation, beginning with careful case assessment and developing a strategy that maximizes your chances of a favorable outcome while minimizing cost and time.",
    faqs: [
      { q: "How long does civil litigation typically take?", a: "Timelines vary significantly based on case complexity. Simple matters may resolve in months, while complex cases could take 1-3 years." },
      { q: "What are the costs involved?", a: "We offer transparent fee structures including fixed fees for certain matters and contingency arrangements where appropriate." },
    ],
  },
  {
    icon: Building2,
    title: "Corporate & Commercial Law",
    overview: "We provide comprehensive legal counsel to businesses of all sizes, from startups to established corporations, covering all aspects of corporate and commercial law.",
    handles: ["Company formation & registration", "Mergers & acquisitions", "Contract drafting & review", "Regulatory compliance", "Corporate governance"],
    approach: "Our corporate practice combines legal expertise with commercial awareness to deliver practical advice that supports your business objectives and protects your interests.",
    faqs: [
      { q: "Can you help with business registration?", a: "Yes, we handle all aspects of company registration with the Corporate Affairs Commission (CAC) and related regulatory requirements." },
      { q: "Do you offer retainer services?", a: "Yes, we offer flexible retainer arrangements for businesses that need ongoing legal support." },
    ],
  },
  {
    icon: Shield,
    title: "Criminal Defence",
    overview: "Our criminal defence team provides vigorous representation for individuals facing criminal charges, ensuring their constitutional rights are fully protected at every stage.",
    handles: ["Bail applications", "Trial representation", "Appeals", "White-collar crime", "Criminal investigations"],
    approach: "We believe every individual deserves a strong defence. We meticulously examine evidence, challenge procedural irregularities, and build compelling cases for our clients.",
    faqs: [
      { q: "What should I do if I'm arrested?", a: "Exercise your right to remain silent and request to speak with your lawyer immediately. Contact us as soon as possible." },
      { q: "Do you handle appeals?", a: "Yes, we handle appeals at all levels, including the Court of Appeal and the Supreme Court." },
    ],
  },
  {
    icon: Heart,
    title: "Family Law",
    overview: "We provide compassionate and discreet legal guidance for families navigating sensitive matters including divorce, custody, and inheritance disputes.",
    handles: ["Divorce & separation", "Child custody & support", "Adoption proceedings", "Matrimonial property", "Inheritance & succession"],
    approach: "We understand the emotional weight of family disputes. Our approach prioritizes amicable resolution where possible while firmly protecting our client's rights and interests.",
    faqs: [
      { q: "How is child custody determined?", a: "Nigerian courts consider the best interest of the child, including the child's welfare, age, and the ability of each parent to provide care." },
      { q: "Can we settle divorce out of court?", a: "Yes, we encourage mediation and alternative dispute resolution when it serves our clients' best interests." },
    ],
  },
  {
    icon: Home,
    title: "Property & Real Estate",
    overview: "We protect your property interests with comprehensive legal services covering transactions, disputes, and regulatory compliance in real estate matters.",
    handles: ["Property due diligence", "Purchase & sale agreements", "Lease agreements", "Land use & zoning", "Property dispute resolution"],
    approach: "Our real estate practice ensures thorough due diligence, clear documentation, and strategic representation to safeguard your property investments.",
    faqs: [
      { q: "Why is due diligence important before buying property?", a: "Due diligence verifies the seller's title, checks for encumbrances, and ensures the property is free from legal disputes, protecting your investment." },
      { q: "Can you help with C of O applications?", a: "Yes, we assist with obtaining Certificates of Occupancy and other statutory land documentation." },
    ],
  },
  {
    icon: Handshake,
    title: "Alternative Dispute Resolution",
    overview: "We offer efficient resolution of disputes through mediation, arbitration, and negotiation, providing cost-effective alternatives to traditional litigation.",
    handles: ["Mediation", "Arbitration", "Negotiation", "Conciliation", "Dispute prevention strategies"],
    approach: "ADR offers significant advantages in terms of time, cost, and confidentiality. We leverage our expertise to facilitate resolutions that satisfy all parties.",
    faqs: [
      { q: "How long does arbitration take?", a: "Arbitration is typically faster than litigation, with most matters concluded within 3-6 months depending on complexity." },
      { q: "Is mediation legally binding?", a: "Mediation outcomes become binding once both parties sign a settlement agreement, which can be registered as a court order." },
    ],
  },
];

function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between p-4 text-left text-navy hover:bg-offwhite transition-colors"
          >
            <span className="text-sm pr-4">{item.q}</span>
            {open === i ? <ChevronUp size={18} className="text-gold shrink-0" /> : <ChevronDown size={18} className="text-muted-foreground shrink-0" />}
          </button>
          <div className={`overflow-hidden transition-all duration-300 ${open === i ? "max-h-40" : "max-h-0"}`}>
            <p className="px-4 pb-4 text-sm text-muted-foreground">{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PracticeAreasPage() {
  const [selectedArea, setSelectedArea] = useState(0);
  const area = areas[selectedArea];

  return (
    <div className="pb-16 lg:pb-0">
      {/* Hero */}
      <section className="bg-navy pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold text-sm tracking-widest uppercase mb-3">Legal Expertise</p>
          <h1 className="text-white mb-4">Practice Areas</h1>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
            We offer comprehensive legal services across multiple areas of law, providing expert counsel and representation.
          </p>
        </div>
      </section>

      {/* Practice Area Selector */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Area tabs */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {areas.map((a, i) => (
              <button
                key={a.title}
                onClick={() => setSelectedArea(i)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-md text-sm transition-all ${
                  selectedArea === i
                    ? "bg-navy text-white"
                    : "bg-white text-muted-foreground border border-border hover:border-gold"
                }`}
              >
                <a.icon size={16} />
                {a.title}
              </button>
            ))}
          </div>

          {/* Overview */}
          <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
                  <area.icon size={24} className="text-gold" />
                </div>
                <h2 className="text-navy">{area.title}</h2>
              </div>
              <div className="w-12 h-0.5 bg-gold mb-6" />
              <p className="text-muted-foreground leading-relaxed mb-8">{area.overview}</p>
              
              <h3 className="text-navy mb-4" style={{ fontSize: "1.2rem" }}>What We Handle</h3>
              <ul className="space-y-3 mb-8">
                {area.handles.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-muted-foreground text-sm">
                    <CheckCircle2 size={16} className="text-gold shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>

              <h3 className="text-navy mb-4" style={{ fontSize: "1.2rem" }}>Our Approach</h3>
              <p className="text-muted-foreground leading-relaxed">{area.approach}</p>
            </div>
            <div>
              <ImageWithFallback
                src={PRACTICE_IMG}
                alt={area.title}
                className="w-full h-[300px] object-cover rounded-lg shadow-lg mb-8"
              />
              <h3 className="text-navy mb-4" style={{ fontSize: "1.2rem" }}>Frequently Asked Questions</h3>
              <FAQAccordion items={area.faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-gold to-[#D4B96A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-navy mb-6">Consult Our Lawyers</h2>
          <p className="text-navy/70 mb-8 max-w-lg mx-auto">
            Whatever your legal needs, our team is prepared to provide expert guidance and representation.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-navy text-white px-10 py-4 rounded-md hover:bg-charcoal transition-colors tracking-wide">
            Schedule a Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
