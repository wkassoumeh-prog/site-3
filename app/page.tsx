import Image from "next/image";
import ServicesSection from "./components/ServicesSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/Contact.Section";


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col w-full max-w-3xl items-center px-4 sm:px-8 md:px-16 py-20 md:py-32 bg-white dark:bg-black shadow-sm rounded-lg mt-6 md:mt-12">
        <div className="flex flex-col items-center w-full mb-10">
          <div className="flex items-center justify-center mb-5">
            <Image
              className="dark:invert"
              src="/scales-of-justice.svg"
              alt="Scales of Justice"
              width={56}
              height={56}
              priority
              style={{ minWidth: 56, minHeight: 56, objectFit: "contain" }}
            />
          </div>
          <h1 className="max-w-[22rem] text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-black dark:text-zinc-50 text-center mb-4">
            Expert Legal Consulting, Trusted Advice.
          </h1>
          <p className="max-w-xl text-base sm:text-lg leading-7 sm:leading-8 text-zinc-600 dark:text-zinc-400 text-center mb-2">
            Providing professional law consulting services for individuals and businesses.<br className="hidden sm:inline" />
            Our experienced team is dedicated to helping you navigate complex legal challenges with clarity and confidence.
          </p>
        </div>
        <div className="flex flex-col gap-4 w-full sm:flex-row sm:justify-center mb-4">
          <a
            className="flex items-center justify-center gap-2 h-12 w-full sm:w-auto px-6 rounded-full bg-foreground text-background font-medium text-base transition-colors hover:bg-[#383838] dark:hover:bg-[#e3e3e3] dark:hover:text-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            href="#contact"
          >
            <Image
              className="dark:invert"
              src="/scales-of-justice.svg"
              alt="Scales of Justice"
              width={20}
              height={20}
              style={{ minWidth: 20, minHeight: 20, objectFit: "contain" }}
            />
            <span>Request Consultation</span>
          </a>
          <a
            className="flex items-center justify-center h-12 w-full sm:w-auto px-6 rounded-full border border-solid border-black/[.12] dark:border-white/[.13] transition-colors font-medium text-base hover:border-transparent hover:bg-black/[.04] dark:hover:bg-[#222] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            href="#services"
          >
            Our Services
          </a>
        </div>
      </main>
      <div className="w-full flex flex-col items-center px-2 md:px-8 mt-8">
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </div>
    </div>
  );
}
