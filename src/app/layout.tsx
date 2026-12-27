import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-H164VS642M";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://attorneyformalpractice.com"),
  title: {
    default: "Medical Malpractice Lawyer | The Juris Law Firm",
    template: "%s | The Juris Law Firm",
  },
  description:
    "Experienced medical malpractice attorneys fighting for victims of medical negligence. Free consultation. No fee unless we win. Contact us today.",
  keywords: [
    "medical malpractice lawyer",
    "medical malpractice attorney",
    "medical negligence lawyer",
    "misdiagnosis attorney",
    "surgical error lawyer",
    "birth injury attorney",
    "nursing home negligence",
    "wrongful death medical malpractice",
  ],
  authors: [{ name: "The Juris Law Firm" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://attorneyformalpractice.com",
    siteName: "The Juris Law Firm",
    title: "Medical Malpractice Lawyer | The Juris Law Firm",
    description:
      "Experienced medical malpractice attorneys fighting for victims of medical negligence. Free consultation. No fee unless we win.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Juris Law Firm - Medical Malpractice Attorneys",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Medical Malpractice Lawyer | The Juris Law Firm",
    description:
      "Experienced medical malpractice attorneys fighting for victims of medical negligence. Free consultation. No fee unless we win.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>
              <Script id="jd-conv-tracking" strategy="afterInteractive">{`(function(){
  if (window.__jdLeadAlertV2) return;
  window.__jdLeadAlertV2 = true;
  window.__jdConvTrackingInit = true;
  var WA_URL = 'https://lead-whatsapp-alerts.cmeraz.workers.dev/api/lead-alert';
  function send(name, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, Object.assign({ event_category: 'lead', page_path: window.location.pathname }, params || {}));
    }
  }
  function extractLead(form) {
    var email = '', name = '', first = '', last = '', phone = '', msgs = [];
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var fields = form.querySelectorAll('input, textarea, select');
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      var type = (el.type || '').toLowerCase();
      if (type === 'password' || type === 'hidden' || type === 'submit' || type === 'button' || type === 'file' || type === 'checkbox' || type === 'radio') continue;
      var val = (el.value || '').trim();
      if (!val) continue;
      var key = ((el.name || '') + ' ' + (el.id || '') + ' ' + (el.placeholder || '') + ' ' + (el.getAttribute('aria-label') || '')).toLowerCase();
      if (/card|cvv|cvc|ssn|csrf|token|captcha|honeypot|gotcha/.test(key)) continue;
      if (!email && (type === 'email' || /e-?mail/.test(key) || emailRe.test(val))) {
        if (emailRe.test(val)) { email = val; continue; }
      }
      if (!phone && (type === 'tel' || /phone|tel|mobile|cell|whatsapp/.test(key))) {
        phone = val; continue;
      }
      if (/first.?name|fname/.test(key) && !first) { first = val; continue; }
      if (/last.?name|lname/.test(key) && !last) { last = val; continue; }
      if (!name && /\b(name|full.?name|your.?name)\b/.test(key) && !/company|firm|business/.test(key)) { name = val; continue; }
      if (el.tagName === 'TEXTAREA' || /message|note|detail|comment|inquiry|project|firm|company|service|budget|subject|case/.test(key)) {
        msgs.push(val.slice(0, 120));
      }
    }
    if (!name && (first || last)) name = (first + ' ' + last).trim();
    return { email: email, name: name, phone: phone, message: msgs.join(' | ').slice(0, 240) };
  }
  function notifyWhatsApp(form) {
    try {
      if (form.checkValidity && !form.checkValidity()) return;
      var lead = extractLead(form);
      if (!lead.email) return;
      var payload = JSON.stringify({
        site: window.location.hostname,
        page: window.location.pathname,
        form: form.id || form.getAttribute('name') || 'form',
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        message: lead.message
      });
      fetch(WA_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: payload, keepalive: true }).catch(function(){});
    } catch (err) {}
  }
  document.addEventListener('click', function(e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = (a.getAttribute('href') || '').trim();
    if (!href || href === '#') return;
    var text = (a.textContent || '').trim().slice(0, 80);
    var lower = href.toLowerCase();
    if (lower.indexOf('tel:') === 0) {
      send('phone_click', { link_url: href, link_text: text });
    } else if (lower.indexOf('mailto:') === 0) {
      send('generate_lead', { lead_source: 'mailto', link_url: href, link_text: text });
    } else if (lower.indexOf('wa.me') !== -1 || lower.indexOf('whatsapp.com') !== -1) {
      send('whatsapp_click', { link_url: href, link_text: text });
    } else if (/calendly\.com|book\.jurisdigital|meet\.jurisdigital|resdiary|opentable|sevenrooms|airbnb\.com|vrbo\.com|cal\.com/i.test(lower) || /\b(book|reserve|schedule|consultation|free audit|free quote|get quote|case evaluation|growth audit)\b/i.test(text)) {
      send('booking_click', { link_url: href, link_text: text });
    } else if (/^https?:\/\//i.test(href)) {
      try {
        var u = new URL(href);
        if (u.hostname && u.hostname !== window.location.hostname && !/facebook|twitter|instagram|linkedin|youtube|tiktok|x\.com|google\.com\/maps/i.test(u.hostname)) {
          send('outbound_lead_click', { link_url: href, link_domain: u.hostname, link_text: text });
        }
      } catch (err) {}
    }
  }, true);
  document.addEventListener('submit', function(e) {
    var form = e.target;
    if (!form || form.tagName !== 'FORM') return;
    if ((form.getAttribute('role') || '').toLowerCase() === 'search') return;
    if ((form.getAttribute('method') || '').toLowerCase() === 'get' && form.querySelector('input[type="search"], input[name="q"], input[name="s"]')) return;
    send('generate_lead', { lead_source: 'form_submit', form_id: form.id || form.getAttribute('name') || 'form' });
    notifyWhatsApp(form);
  }, true);
})();`}</Script>
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
