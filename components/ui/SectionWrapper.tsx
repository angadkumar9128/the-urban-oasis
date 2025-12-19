
import React from 'react';

interface SectionWrapperProps {
  id?: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  className?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, title, subtitle, children, className = 'bg-cream' }) => {
  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-poppins font-bold text-brown-800 sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-lg text-brown-600 font-lora italic">
            {subtitle}
          </p>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
};

export default SectionWrapper;
