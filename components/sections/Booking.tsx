
import React, { useState } from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { GAMES_DATA, WELLNESS_DATA } from '../../constants';

type BookingTab = 'Table' | 'Game' | 'Massage';

const TableReservationForm: React.FC = () => (
    <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="guests" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Number of Guests</label>
                <input type="number" id="guests" name="guests" defaultValue="2" min="1" className="w-full p-3 border border-brown-600/20 rounded-md bg-white"/>
            </div>
            <div>
                <label htmlFor="table-date" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Date</label>
                <input type="date" id="table-date" name="date" className="w-full p-3 border border-brown-600/20 rounded-md bg-white"/>
            </div>
        </div>
        <div>
            <label htmlFor="table-time" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Time</label>
            <input type="time" id="table-time" name="time" className="w-full p-3 border border-brown-600/20 rounded-md bg-white"/>
        </div>
        <div>
            <button type="submit" className="w-full bg-teal-500 text-white font-poppins font-semibold py-3 rounded-md text-lg hover:bg-teal-600">Reserve Table</button>
        </div>
    </form>
);

const GameBookingForm: React.FC = () => (
    <form className="space-y-6">
        <div>
            <label htmlFor="game" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Select Game</label>
            <select id="game" name="game" className="w-full p-3 border border-brown-600/20 rounded-md bg-white">
                {GAMES_DATA.map(g => <option key={g.name}>{g.name}</option>)}
            </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="game-date" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Date</label>
                <input type="date" id="game-date" name="date" className="w-full p-3 border border-brown-600/20 rounded-md bg-white"/>
            </div>
            <div>
                <label htmlFor="game-time" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Time</label>
                <input type="time" id="game-time" name="time" className="w-full p-3 border border-brown-600/20 rounded-md bg-white"/>
            </div>
        </div>
        <div>
            <button type="submit" className="w-full bg-teal-500 text-white font-poppins font-semibold py-3 rounded-md text-lg hover:bg-teal-600">Book Game</button>
        </div>
    </form>
);

const MassageBookingForm: React.FC = () => (
    <form className="space-y-6">
        <div>
            <label htmlFor="service" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Select Service</label>
            <select id="service" name="service" className="w-full p-3 border border-brown-600/20 rounded-md bg-white">
                {WELLNESS_DATA.map(s => <option key={s.name}>{s.name}</option>)}
            </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="massage-date" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Date</label>
                <input type="date" id="massage-date" name="date" className="w-full p-3 border border-brown-600/20 rounded-md bg-white"/>
            </div>
            <div>
                <label htmlFor="massage-time" className="block text-sm font-poppins font-semibold text-brown-800 mb-2">Time</label>
                <input type="time" id="massage-time" name="time" className="w-full p-3 border border-brown-600/20 rounded-md bg-white"/>
            </div>
        </div>
        <div>
            <button type="submit" className="w-full bg-teal-500 text-white font-poppins font-semibold py-3 rounded-md text-lg hover:bg-teal-600">Book Massage</button>
        </div>
    </form>
);

const Booking: React.FC = () => {
    const [activeTab, setActiveTab] = useState<BookingTab>('Table');

    const renderForm = () => {
        switch (activeTab) {
            case 'Table': return <TableReservationForm />;
            case 'Game': return <GameBookingForm />;
            case 'Massage': return <MassageBookingForm />;
            default: return null;
        }
    };

  return (
    <SectionWrapper title="Reservations" subtitle="Book your experience with ease">
        <div className="max-w-2xl mx-auto">
            <div className="flex justify-center border-b-2 border-brown-600/10 mb-6">
                {(['Table', 'Game', 'Massage'] as BookingTab[]).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-3 font-poppins font-semibold text-lg transition-colors duration-300 ${
                            activeTab === tab 
                                ? 'border-b-4 border-teal-500 text-teal-500' 
                                : 'text-brown-600 hover:text-teal-500'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>
            <div className="bg-white p-8 rounded-lg shadow-xl">
                {renderForm()}
            </div>
        </div>
    </SectionWrapper>
  );
};

export default Booking;
