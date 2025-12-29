import React from "react";

const services = [
  {
    title: "Business Law Consulting",
    description:
      "Guidance on regulatory compliance, contracts, business formation, and dispute resolution to protect and grow your business.",
    icon: (
      <svg className="w-8 h-8 text-slate-600 dark:text-slate-400 mb-3" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="4" stroke="currentColor" />
        <rect x="6" y="16" width="12" height="5" rx="2.5" stroke="currentColor" />
      </svg>
    ),
  },
  {
    title: "Personal Legal Advice",
    description:
      "Clear, compassionate advice on wills, trusts, estate planning, family law, and personal legal matters—tailored to your situation.",
    icon: (
      <svg className="w-8 h-8 text-slate-600 dark:text-slate-400 mb-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path stroke="currentColor" d="M3 17s2-4 9-4 9 4 9 4" />
        <circle cx="12" cy="7" r="4" stroke="currentColor" />
      </svg>
    ),
  },
  {
    title: "Contract Review & Drafting",
    description:
      "Meticulous drafting and careful review of contracts and agreements with your rights and interests in mind.",
    icon: (
      <svg className="w-8 h-8 text-slate-600 dark:text-slate-400 mb-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" />
        <path stroke="currentColor" d="M8 12h8" />
      </svg>
    ),
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-16 px-4 bg-white dark:bg-black w-full first:pt-8">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-zinc-50 mb-4">
          Services I Offer
        </h2>
        <p className="text-gray-600 dark:text-zinc-400">
          Professional legal consulting services tailored to your needs.
        </p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-4xl mx-auto">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm p-8 hover:shadow-md hover:border-gray-300 dark:hover:border-zinc-700 transition-all flex flex-col items-center text-center"
          >
            {service.icon}
            <h3 className="text-xl font-semibold text-gray-900 dark:text-zinc-50 mb-2">{service.title}</h3>
            <p className="text-gray-600 dark:text-zinc-400">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
