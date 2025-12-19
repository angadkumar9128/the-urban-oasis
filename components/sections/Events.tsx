
import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';

const EventCard: React.FC<{title: string, date: string, description: string, image: string}> = ({title, date, description, image}) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row items-center">
        <img src={image} alt={title} className="w-full md:w-1/3 h-48 md:h-full object-cover"/>
        <div className="p-6">
            <p className="text-sm font-semibold text-teal-500 font-poppins">{date}</p>
            <h3 className="text-2xl font-poppins font-bold text-brown-800 mt-1">{title}</h3>
            <p className="mt-2 text-brown-600">{description}</p>
            <button className="mt-4 font-semibold text-teal-500 hover:text-teal-600 transition-colors">Learn More &rarr;</button>
        </div>
    </div>
);

const Events: React.FC = () => {
  return (
    <SectionWrapper title="Events & Offers" subtitle="Stay updated with our latest happenings and promotions">
      <div className="space-y-12">
        <div>
          <h2 className="text-3xl font-poppins font-bold text-brown-800 mb-6 text-center">Upcoming Events</h2>
          <div className="space-y-8">
            <EventCard 
              title="Live Music Night"
              date="Friday, Oct 28th @ 8:00 PM"
              description="Enjoy an evening of acoustic melodies with local artist Sarah Jones. No cover charge."
              image="https://picsum.photos/seed/music/600/400"
            />
             <EventCard 
              title="Board Game Tournament"
              date="Saturday, Nov 5th @ 2:00 PM"
              description="Compete for prizes and glory in our annual Settlers of Catan tournament. Sign up now!"
              image="https://picsum.photos/seed/tournament/600/400"
            />
          </div>
        </div>

        <div>
           <h2 className="text-3xl font-poppins font-bold text-brown-800 mb-8 text-center">Current Offers</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-teal-500/10 p-8 rounded-lg text-center border-2 border-teal-500 border-dashed">
                <h3 className="text-2xl font-poppins font-bold text-brown-800">Happy Hour</h3>
                <p className="text-brown-600 mt-2">Weekdays 4-6 PM. Get 50% off on all specialty drinks and appetizers!</p>
             </div>
             <div className="bg-orange-500/10 p-8 rounded-lg text-center border-2 border-orange-500 border-dashed">
                <h3 className="text-2xl font-poppins font-bold text-brown-800">Student Discount</h3>
                <p className="text-brown-600 mt-2">Show your student ID and get 15% off your total bill, any time.</p>
             </div>
           </div>
        </div>

      </div>
    </SectionWrapper>
  );
};

export default Events;
