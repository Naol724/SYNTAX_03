'use client';

import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactItems = [
  {
    icon: MapPin,
    title: "Address",
    content: <>Bole Dembel, Amir Commercial Complex<br />Addis Ababa, Ethiopia</>,
  },
  {
    icon: Phone,
    title: "Phone",
    content: (
      <>
        <a href="tel:+251945455141" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors block">
          +251 945 455 141
        </a>
        <a href="tel:+251940023840" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors block">
          +251 940 023 840
        </a>
      </>
    ),
  },
  {
    icon: Mail,
    title: "Email",
    content: (
      <a
        href="mailto:syntaxsoftwaresolution@gmail.com"
        className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
      >
        syntaxsoftwaresolution@gmail.com
      </a>
    ),
  },
  {
    icon: Clock,
    title: "Hours",
    content: (
      <>
        Mon–Fri: 8:00 AM – 6:00 PM<br />
        Sat: 9:00 AM – 4:00 PM · Support 24/7
      </>
    ),
  },
];

export function LocationMap() {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="section-label"><MapPin className="w-3.5 h-3.5" /> Visit us</span>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
            Our office in Addis Ababa
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
          <div className="grid grid-cols-2 gap-3">
            {contactItems.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
              >
                <item.icon className="w-4 h-4 text-blue-600 dark:text-blue-400 mb-2.5" />
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">{item.title}</h3>
                <div className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  {item.content}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-gray-200 overflow-hidden dark:border-gray-800 min-h-[280px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.3174947725547!2d38.7862767!3d9.0295328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85f3e2e8e17d%3A0x8a5e2e5e5e5e5e5e!2sBole%2C%20Addis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "280px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Syntax Software Solutions Office Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
