import type { Metadata } from 'next'
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ContactForm from '@/components/forms/ContactForm'
import SectionHeader from '@/components/ui/SectionHeader'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with HawkLab for IT support, repairs, CCTV installation and more. Based in Coimbatore, serving pan-India.',
}

const CONTACT_CARDS = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 95006 18899',
    sub: 'Mon – Sat · 9 AM – 8 PM',
    href: 'tel:+919500618899',
    iconClass: 'icon-blue',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'support@hawklab.in',
    sub: 'Reply within 4 hours',
    href: 'mailto:support@hawklab.in',
    iconClass: 'icon-blue',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat for fastest response',
    sub: 'Usually responds in minutes',
    href: 'https://wa.me/919500618899?text=Hi%20HawkLab%2C%20I%20need%20IT%20support.',
    iconClass: 'text-green-400',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Coimbatore, Tamil Nadu',
    sub: 'Serving pan-India remotely',
    href: 'https://maps.google.com/?q=Coimbatore,Tamil+Nadu',
    iconClass: 'icon-amber',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon – Sat · 9 AM – 8 PM',
    sub: 'Emergency support 24/7',
    href: null,
    iconClass: 'icon-blue',
  },
]

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Mini hero */}
        <section className="page-hero-pad bg-hero bg-dot-grid relative overflow-hidden">
          <div className="wrap relative z-10 text-center">
            <span className="badge-blue mb-4 inline-block">Get in touch</span>
            <h1 className="h-section font-display mb-4">
              We&apos;re just a message away
            </h1>
            <p className="t-muted max-w-xl mx-auto">
              Whether it&apos;s a quick repair, a big project or just a question — reach out and
              we&apos;ll get back to you within 2 hours.
            </p>
          </div>
        </section>

        {/* Contact grid */}
        <section className="section-pad bg-[var(--bg)]">
          <div className="wrap">
            <div className="grid lg:grid-cols-2 gap-12 items-start">

              {/* Left: contact cards */}
              <div>
                <SectionHeader
                  label="Reach us"
                  title="Multiple ways to connect"
                  align="left"
                />
                <div className="mt-8 space-y-5">
                  {CONTACT_CARDS.map(({ icon: Icon, label, value, sub, href, iconClass }) => {
                    const inner = (
                      <div className="card card-hover p-5 flex items-start gap-4">
                        <div className="icon-md shrink-0 mt-0.5">
                          <Icon className={`w-5 h-5 ${iconClass}`} />
                        </div>
                        <div>
                          <p className="text-xs t-label mb-0.5">{label}</p>
                          <p className="text-sm font-medium text-[var(--text)]">{value}</p>
                          <p className="text-xs t-muted mt-0.5">{sub}</p>
                        </div>
                      </div>
                    )
                    return href ? (
                      <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                        {inner}
                      </a>
                    ) : (
                      <div key={label}>{inner}</div>
                    )
                  })}
                </div>
              </div>

              {/* Right: contact form */}
              <div>
                <SectionHeader
                  label="Send a message"
                  title="Tell us what you need"
                  align="left"
                />
                <div className="card p-6 md:p-8 mt-8">
                  <ContactForm />
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
