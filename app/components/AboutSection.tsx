const AboutSection = () => {
  return (
    <section id="about" className="py-14 px-4 bg-white dark:bg-black w-full">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-zinc-50 mb-4 text-center">
          About Me
        </h2>
        <p className="text-gray-700 dark:text-zinc-400 text-base mb-6 text-center">
          I am a dedicated legal consultant committed to providing clear, practical, and effective legal solutions for individuals and businesses. With extensive experience navigating complex legal matters, I offer straightforward advice designed to protect your interests and achieve your goals.
        </p>
        <ul className="list-disc list-inside space-y-2 max-w-md mx-auto text-gray-800 dark:text-zinc-300">
          <li>Expertise in business law, contracts, estate planning, and personal legal matters</li>
          <li>Transparent, responsive, and client-focused guidance throughout every case</li>
          <li>Practical solutions tailored to your unique legal needs</li>
        </ul>
      </div>
    </section>
  );
};

export default AboutSection;
    