import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  X,
  GraduationCap,
  Briefcase,
  Scale,
  Mail,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import grace from'../../../assests/mum.jpeg'
import ebuka from '../../../assests/ebuka.jpeg'
const teamMembers = [
  {
    name: "Mag. Grace Ukeje",
    position: "Director",
    specialty: "Corporate & Commercial Law",
    image: grace,
    bio: "Mag. Grace Ukeje is the founder of katenathan & Partners. With over 18 years of experience in corporate and commercial law, She has advised numerous businesses across Nigeria on complex transactions, regulatory compliance, and corporate governance.",
    education: [
      "LL.B, University of Nigeria, Nsukka",
      "BL, Nigerian Law School",
      "LL.M, University of Lagos",
    ],
    barMembership: [
      "Nigerian Bar Association",
      "International Bar Association",
    ],
    focus: [
      "Mergers & Acquisitions",
      "Corporate Governance",
      "Commercial Contracts",
      "Regulatory Compliance",
    ],
  },
  {
    name: "Barr. Ebuka Ukeje`",
    position: "Secretary",
    specialty: "Corporate & Commercial Law",
    image: ebuka,
    bio: "Barr. Ebuka is a seasoned legal professional with extensive experience in corporate and commercial law. He has provided strategic legal advice to various businesses across Nigeria, ensuring compliance with regulatory requirements and facilitating complex transactions.",
    education: [
      "LL.B, University of Nigeria, Nsukka",
      "BL, Nigerian Law School",
      "LL.M, University of Lagos",
    ],
    barMembership: [
      "Nigerian Bar Association",
      "International Bar Association",
    ],
    focus: [
      "Mergers & Acquisitions",
      "Corporate Governance",
      "Commercial Contracts",
      "Regulatory Compliance",
    ],
  },
  {
    name: "Mag. Grace Ukeje",
    position: "Director",
    specialty: "Corporate & Commercial Law",
    image: grace,
    bio: "Mag. Grace Ukeje is the founder of katenathan & Partners. With over 18 years of experience in corporate and commercial law, She has advised numerous businesses across Nigeria on complex transactions, regulatory compliance, and corporate governance.",
    education: [
      "LL.B, University of Nigeria, Nsukka",
      "BL, Nigerian Law School",
      "LL.M, University of Lagos",
    ],
    barMembership: [
      "Nigerian Bar Association",
      "International Bar Association",
    ],
    focus: [
      "Mergers & Acquisitions",
      "Corporate Governance",
      "Commercial Contracts",
      "Regulatory Compliance",
    ],
  },
  {
    name: "Barr. Ebuka Ukeje`",
    position: "Secretary",
    specialty: "Corporate & Commercial Law",
    image: ebuka,
    bio: "Barr. Ebuka is a seasoned legal professional with extensive experience in corporate and commercial law. He has provided strategic legal advice to various businesses across Nigeria, ensuring compliance with regulatory requirements and facilitating complex transactions.",
    education: [
      "LL.B, University of Nigeria, Nsukka",
      "BL, Nigerian Law School",
      "LL.M, University of Lagos",
    ],
    barMembership: [
      "Nigerian Bar Association",
      "International Bar Association",
    ],
    focus: [
      "Mergers & Acquisitions",
      "Corporate Governance",
      "Commercial Contracts",
      "Regulatory Compliance",
    ],
  },
];

export function TeamPage() {
  const [selectedMember, setSelectedMember] = useState<number | null>(null);

  return (
    <div className="pb-16 lg:pb-0">
      {/* Hero */}
      <section className="bg-navy pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold text-sm tracking-widest uppercase mb-3">
            Meet Our Lawyers
          </p>
          <h1 className="text-white mb-4">Our Team</h1>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
            Our team of experienced barristers and solicitors brings expertise,
            dedication, and a passion for justice to every case.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <div
                key={member.name}
                className="bg-white rounded-lg overflow-hidden border border-border hover:border-gold hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="relative overflow-hidden h-64">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-6">
                  <h3
                    className="text-navy mb-1"
                    style={{ fontSize: "1.15rem" }}
                  >
                    {member.name}
                  </h3>
                  <p className="text-gold text-sm mb-1">{member.position}</p>
                  <p className="text-muted-foreground text-xs mb-4">
                    {member.specialty}
                  </p>
                  <button
                    onClick={() => setSelectedMember(i)}
                    className="inline-flex items-center gap-1 text-navy text-sm hover:text-gold transition-colors"
                  >
                    View Profile <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Profile Modal */}
      {selectedMember !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <ImageWithFallback
                src={teamMembers[selectedMember].image}
                alt={teamMembers[selectedMember].name}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-6 left-6">
                <h2 className="text-white mb-1">
                  {teamMembers[selectedMember].name}
                </h2>
                <p className="text-gold">
                  {teamMembers[selectedMember].position}
                </p>
              </div>
            </div>
            <div className="p-8">
              <p className="text-muted-foreground leading-relaxed mb-8">
                {teamMembers[selectedMember].bio}
              </p>

              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <GraduationCap size={18} className="text-gold" />
                    <h4
                      className="text-navy"
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontWeight: 600,
                      }}
                    >
                      Education
                    </h4>
                  </div>
                  <ul className="space-y-2">
                    {teamMembers[selectedMember].education.map((e) => (
                      <li key={e} className="text-sm text-muted-foreground">
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Scale size={18} className="text-gold" />
                    <h4
                      className="text-navy"
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontWeight: 600,
                      }}
                    >
                      Bar Membership
                    </h4>
                  </div>
                  <ul className="space-y-2">
                    {teamMembers[selectedMember].barMembership.map((m) => (
                      <li key={m} className="text-sm text-muted-foreground">
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8">
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase size={18} className="text-gold" />
                  <h4
                    className="text-navy"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 600,
                    }}
                  >
                    Practice Focus
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {teamMembers[selectedMember].focus.map((f) => (
                    <span
                      key={f}
                      className="bg-gold/10 text-navy text-xs px-3 py-1.5 rounded-md"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-navy text-white px-6 py-3 rounded-md hover:bg-charcoal transition-colors mt-8"
                onClick={() => setSelectedMember(null)}
              >
                <Mail size={16} />
                Contact {teamMembers[selectedMember].name.split(" ")[1]}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-gold to-[#D4B96A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-navy mb-6">Work With Our Legal Team</h2>
          <p className="text-navy/70 mb-8 max-w-lg mx-auto">
            Schedule a consultation with one of our experienced lawyers today.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-navy text-white px-10 py-4 rounded-md hover:bg-charcoal transition-colors tracking-wide"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
