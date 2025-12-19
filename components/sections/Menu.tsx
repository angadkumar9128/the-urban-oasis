
import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { MENU_DATA } from '../../constants';

const MenuItem: React.FC<{item: import('../../types').MenuItem}> = ({ item }) => {
    return (
        <div className="group relative py-4">
            <div className="flex justify-between items-start">
                <div>
                    <h4 className="text-xl font-poppins font-semibold text-brown-800">{item.name}</h4>
                    <p className="text-brown-600 mt-1 italic text-sm">{item.description}</p>
                </div>
                <div className="flex-shrink-0 ml-4">
                    <p className="text-lg font-poppins font-semibold text-teal-500">{item.price}</p>
                </div>
            </div>
            <div className="pointer-events-none absolute z-10 top-0 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 group-hover:-translate-y-full transition-all duration-300">
                <img src={item.image} alt={item.name} className="w-40 h-40 object-cover rounded-lg shadow-2xl border-4 border-white"/>
            </div>
        </div>
    );
};


const Menu: React.FC = () => {
  return (
    <SectionWrapper title="Our Menu" subtitle="A culinary journey designed to delight your senses">
      <div className="max-w-4xl mx-auto">
        {MENU_DATA.map((category) => (
          <div key={category.category} className="mb-12">
            <h3 className="text-3xl font-poppins font-bold text-brown-800 text-center mb-6 pb-2 border-b-2 border-teal-500 inline-block">
              {category.category}
            </h3>
            <div className="divide-y divide-brown-600/20">
              {category.items.map((item) => (
                <MenuItem key={item.name} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Menu;
