
import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import Card from '../ui/Card';
import { TEAM_DATA } from '../../constants';

const AboutUs: React.FC = () => {
  return (
    <>
      <SectionWrapper title="About Us" subtitle="The story, passion, and people behind The Urban Oasis">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="prose max-w-none text-brown-600">
            <h3 className="text-2xl font-poppins font-bold text-brown-800">Our Story</h3>
            <p>
              The Urban Oasis was born from a simple idea: to create a space where people could truly connect, relax, and have fun under one roof. In a world that's always moving, we wanted to build a sanctuary—a place to pause, enjoy a great meal, engage in friendly competition, and find a moment of peace.
            </p>
            <h3 className="text-2xl font-poppins font-bold text-brown-800 mt-8">Our Mission</h3>
            <p>
              Our mission is to provide a unique, high-quality experience that caters to the mind, body, and soul. We are committed to sourcing the best ingredients, maintaining a vibrant and welcoming atmosphere, and offering services that help our guests recharge and reconnect.
            </p>
          </div>
          <div>
            <img src="https://picsum.photos/seed/ourspace/800/600" alt="Interior of The Urban Oasis" className="rounded-lg shadow-xl w-full h-auto" />
          </div>
        </div>
      </SectionWrapper>
      <SectionWrapper title="Meet the Team" subtitle="The passionate individuals who make it all happen" className="bg-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_DATA.map((member) => (
            <Card 
              key={member.name}
              imageSrc={member.image}
              imageAlt={`Photo of ${member.name}`}
              title={member.name}
            >
              <p className="font-poppins text-teal-500 font-semibold">{member.role}</p>
              <p className="mt-2 text-sm">{member.bio}</p>
            </Card>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
};

export default AboutUs;
