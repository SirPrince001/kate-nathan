import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, phone, message } = form;

    // Format message
    const text = `message from katenathan & Partners website contact:
  
Name: ${name} 
Email: ${email}
Phone: ${phone}
Message: ${message}`;

    // Replace with your WhatsApp number (include country code, no + or spaces)
    const whatsappNumber = "234 803 711 1183";

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    // Open WhatsApp
    window.open(url, "_blank");

    // UI feedback
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", phone: "", message: "" });
    }, 4000);
  };

  return (
    <div className="pb-16 lg:pb-0">
      {/* Hero */}
      <section className="bg-navy pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold text-sm tracking-widest uppercase mb-3">
            Get in Touch
          </p>
          <h1 className="text-white mb-4">Contact Us</h1>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
            We are here to help with your legal needs. Reach out to schedule a
            consultation or make an enquiry.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-lg p-8 lg:p-10 border border-border shadow-sm">
                <h3 className="text-navy mb-6">Send Us a Message</h3>
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4">
                      <CheckCircle size={32} className="text-green-600" />
                    </div>
                    <h4
                      className="text-navy mb-2"
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontWeight: 600,
                      }}
                    >
                      Message Sent!
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      Thank you for reaching out. We will get back to you within
                      24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm text-navy mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-md border border-border bg-offwhite focus:outline-none focus:border-gold transition-colors"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-navy mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-md border border-border bg-offwhite focus:outline-none focus:border-gold transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-navy mb-2">
                        Phone Number
                      </label>
                      <input
                        type="number"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-md border border-border bg-offwhite focus:outline-none focus:border-gold transition-colors"
                        placeholder="+234 800 000 0000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-navy mb-2">
                        Message
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-md border border-border bg-offwhite focus:outline-none focus:border-gold transition-colors resize-none"
                        placeholder="Describe your legal needs..."
                      />
                    </div>
                    <button
                      type="submit"
                      // onSubmit={handleSubmit}
                      className="inline-flex items-center gap-2 bg-navy text-white px-8 py-3.5 rounded-md hover:bg-charcoal transition-colors w-full sm:w-auto justify-center"
                    >
                      <Send size={16} />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-lg p-8 border border-border">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-gold" />
                  </div>
                  <div>
                    <h4
                      className="text-navy mb-1"
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontWeight: 600,
                      }}
                    >
                      Phone
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      +234 803 711 1183
                    </p>
                    <p className="text-muted-foreground text-sm">
                      +234 708 783 7962
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-gold" />
                  </div>
                  <div>
                    <h4
                      className="text-navy mb-1"
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontWeight: 600,
                      }}
                    >
                      Email
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      info@katenathanandpartners.com.ng
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-gold" />
                  </div>
                  <div>
                    <h4
                      className="text-navy mb-1"
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontWeight: 600,
                      }}
                    >
                      Office Address
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      7 Factory Road,
                      <br />
                      Aba, Abia State,
                      <br />
                      Nigeria
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-gold" />
                  </div>
                  <div>
                    <h4
                      className="text-navy mb-1"
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontWeight: 600,
                      }}
                    >
                      Business Hours
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      Monday – Friday
                    </p>
                    <p className="text-muted-foreground text-sm">
                      8:00 AM – 5:00 PM
                    </p>
                    <p className="text-muted-foreground text-xs mt-1">
                      Closed on weekends & public holidays
                    </p>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="bg-charcoal rounded-lg p-8 text-center h-48 flex flex-col items-center justify-center">
                <MapPin size={32} className="text-gold mb-3" />
                <p className="text-white/80 text-sm">7 Factory Road, Aba</p>
                <p className="text-white/50 text-xs mt-1">
                  Abia State, Nigeria
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
