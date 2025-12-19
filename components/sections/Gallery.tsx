
import React, { useState } from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { GALLERY_IMAGES } from '../../constants';

const Gallery: React.FC = () => {
  const categories = ['All', ...new Set(GALLERY_IMAGES.map(img => img.category))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  return (
    <SectionWrapper title="Gallery" subtitle="A glimpse into the world of The Urban Oasis">
      <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-8">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 text-sm md:text-base font-poppins font-semibold rounded-full transition-all duration-300 ${
              activeCategory === category
                ? 'bg-teal-500 text-white shadow-md'
                : 'bg-white text-brown-600 hover:bg-teal-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredImages.map((image, index) => (
          <div key={index} className="overflow-hidden rounded-lg shadow-lg group">
            <img 
              src={image.src} 
              alt={image.alt}
              className="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Gallery;
