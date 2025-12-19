
import React from 'react';
import { Section } from '../../types';
import Card from '../ui/Card';

interface HomeProps {
    setActiveSection: (section: Section) => void;
}

const Home: React.FC<HomeProps> = ({ setActiveSection }) => {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[80vh] bg-fixed bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/cafe/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center text-white p-6">
            <h1 className="text-5xl md:text-7xl font-poppins font-bold drop-shadow-lg">Eat. Play. Relax.</h1>
            <p className="mt-4 text-xl md:text-2xl font-lora italic drop-shadow-md">Your everyday escape.</p>
            <button 
              onClick={() => setActiveSection(Section.About)}
              className="mt-8 bg-teal-500 text-white font-poppins font-semibold py-3 px-8 rounded-full text-lg hover:bg-teal-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Explore Our World
            </button>
          </div>
        </div>
      </div>

      {/* Featured Sections */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-poppins font-bold text-brown-800 sm:text-5xl">Welcome to The Urban Oasis</h2>
            <p className="mt-4 text-lg text-brown-600">
              A unique haven in the heart of the city where you can delight your senses, challenge your friends, and rejuvenate your spirit. We've blended the comfort of a café with the thrill of an amusement zone and the serenity of a wellness spa.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card imageSrc="https://picsum.photos/seed/savor/600/400" imageAlt="Delicious food" title="Savor the Moment">
                <p className="mb-4">From aromatic coffees to hearty meals and delectable desserts, our menu is a celebration of flavor.</p>
                <button onClick={() => setActiveSection(Section.Menu)} className="font-semibold text-teal-500 hover:text-teal-600 transition-colors">View Menu &rarr;</button>
            </Card>
            <Card imageSrc="https://picsum.photos/seed/unleash/600/400" imageAlt="People playing games" title="Unleash Your Fun Side">
                <p className="mb-4">Challenge your friends to a game of snooker, foosball, or dive into our collection of board games.</p>
                <button onClick={() => setActiveSection(Section.Amusement)} className="font-semibold text-teal-500 hover:text-teal-600 transition-colors">Explore Games &rarr;</button>
            </Card>
            <Card imageSrc="https://picsum.photos/seed/calm/600/400" imageAlt="Relaxing massage" title="Find Your Calm">
                <p className="mb-4">Escape the hustle and bustle with our professional massage and relaxation services.</p>
                <button onClick={() => setActiveSection(Section.Wellness)} className="font-semibold text-teal-500 hover:text-teal-600 transition-colors">Discover Wellness &rarr;</button>
            </Card>
          </div>
        </div>
      </section>

       {/* Testimonials */}
       <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-poppins font-bold text-brown-800">What Our Guests Say</h2>
            <div className="mt-8 max-w-2xl mx-auto">
                <div className="bg-cream/50 p-8 rounded-xl shadow-sm">
                    <p className="font-lora italic text-brown-600 text-lg">"The Urban Oasis is my favorite spot in the city. The coffee is perfect, the games are a blast, and the massages are heavenly. A truly one-of-a-kind place!"</p>
                    <p className="mt-4 font-poppins font-semibold text-brown-800">- Alex Johnson</p>
                </div>
            </div>
        </div>
       </section>
    </div>
  );
};

export default Home;
