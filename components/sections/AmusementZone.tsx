
import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { GAMES_DATA } from '../../constants';
import Card from '../ui/Card';

const AmusementZone: React.FC = () => {
  return (
    <>
      <SectionWrapper title="Amusement Zone" subtitle="Challenge your friends, have fun, and make memories">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GAMES_DATA.map((game) => (
            <Card
              key={game.name}
              imageSrc={game.image}
              imageAlt={`People playing ${game.name}`}
              title={game.name}
              className="bg-white"
            >
              <p>{game.description}</p>
              <p className="mt-4 font-poppins font-semibold text-teal-500 text-lg">{game.pricing}</p>
            </Card>
          ))}
        </div>
      </SectionWrapper>
      <SectionWrapper title="Book a Game" subtitle="Reserve your spot for some friendly competition" className="bg-white">
        <div className="max-w-2xl mx-auto bg-cream p-8 rounded-lg shadow-lg">
          <form className="space-y-6">
            <div>
              <label htmlFor="game" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Select Game</label>
              <select id="game" name="game" className="w-full p-3 border border-brown-600/20 rounded-md focus:ring-teal-500 focus:border-teal-500 bg-white">
                {GAMES_DATA.map(g => <option key={g.name}>{g.name}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="date" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Date</label>
                    <input type="date" id="date" name="date" className="w-full p-3 border border-brown-600/20 rounded-md focus:ring-teal-500 focus:border-teal-500" />
                </div>
                 <div>
                    <label htmlFor="time" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Time</label>
                    <input type="time" id="time" name="time" className="w-full p-3 border border-brown-600/20 rounded-md focus:ring-teal-500 focus:border-teal-500" />
                </div>
            </div>
            <div>
              <label htmlFor="duration" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Duration (in hours)</label>
              <input type="number" id="duration" name="duration" defaultValue="1" min="1" className="w-full p-3 border border-brown-600/20 rounded-md focus:ring-teal-500 focus:border-teal-500" />
            </div>
            <div>
              <button type="submit" className="w-full bg-teal-500 text-white font-poppins font-semibold py-3 px-6 rounded-md text-lg hover:bg-teal-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Request Booking
              </button>
            </div>
          </form>
        </div>
      </SectionWrapper>
    </>
  );
};

export default AmusementZone;
