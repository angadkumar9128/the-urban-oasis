
import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { WELLNESS_DATA } from '../../constants';
import Card from '../ui/Card';

const Wellness: React.FC = () => {
  return (
     <>
      <SectionWrapper title="Wellness & Massage" subtitle="A serene escape to rejuvenate your mind and body">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WELLNESS_DATA.map((service) => (
            <Card
              key={service.name}
              imageSrc={service.image}
              imageAlt={`Illustration for ${service.name}`}
              title={service.name}
              className="bg-white"
            >
              <p>{service.description}</p>
              <div className="mt-4 flex justify-between items-center font-poppins font-semibold">
                <span className="text-brown-600">{service.duration}</span>
                <span className="text-teal-500 text-lg">{service.price}</span>
              </div>
            </Card>
          ))}
        </div>
      </SectionWrapper>
      <SectionWrapper title="Book a Massage" subtitle="Schedule your moment of tranquility" className="bg-white">
        <div className="max-w-2xl mx-auto bg-cream p-8 rounded-lg shadow-lg">
          <form className="space-y-6">
            <div>
              <label htmlFor="service" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Select Service</label>
              <select id="service" name="service" className="w-full p-3 border border-brown-600/20 rounded-md focus:ring-teal-500 focus:border-teal-500 bg-white">
                {WELLNESS_DATA.map(s => <option key={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="massage-date" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Date</label>
                    <input type="date" id="massage-date" name="date" className="w-full p-3 border border-brown-600/20 rounded-md focus:ring-teal-500 focus:border-teal-500" />
                </div>
                 <div>
                    <label htmlFor="massage-time" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Time</label>
                    <input type="time" id="massage-time" name="time" className="w-full p-3 border border-brown-600/20 rounded-md focus:ring-teal-500 focus:border-teal-500" />
                </div>
            </div>
             <div>
              <label htmlFor="therapist" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Preferred Therapist</label>
              <select id="therapist" name="therapist" className="w-full p-3 border border-brown-600/20 rounded-md focus:ring-teal-500 focus:border-teal-500 bg-white">
                <option>Any Available</option>
                <option>Emily White</option>
                <option>David Green</option>
              </select>
            </div>
            <div>
              <button type="submit" className="w-full bg-teal-500 text-white font-poppins font-semibold py-3 px-6 rounded-md text-lg hover:bg-teal-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Book Appointment
              </button>
            </div>
          </form>
        </div>
      </SectionWrapper>
     </>
  );
};

export default Wellness;
