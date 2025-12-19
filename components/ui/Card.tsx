
import React from 'react';

interface CardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ imageSrc, imageAlt, title, children, className }) => {
  return (
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${className}`}>
      <img className="w-full h-56 object-cover" src={imageSrc} alt={imageAlt} />
      <div className="p-6">
        <h3 className="text-2xl font-poppins font-bold text-brown-800 mb-2">{title}</h3>
        <div className="font-lora text-brown-600">{children}</div>
      </div>
    </div>
  );
};

export default Card;
