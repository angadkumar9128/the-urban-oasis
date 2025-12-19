
import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';

const ContactUs: React.FC = () => {
  return (
    <SectionWrapper title="Contact Us" subtitle="We'd love to hear from you. Get in touch!">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-poppins font-bold text-brown-800 mb-4">Send us a Message</h3>
                <form className="space-y-4">
                    <div>
                        <label htmlFor="name" className="sr-only">Name</label>
                        <input type="text" id="name" placeholder="Your Name" className="w-full p-3 border border-brown-600/20 rounded-md bg-cream/50"/>
                    </div>
                    <div>
                        <label htmlFor="email" className="sr-only">Email</label>
                        <input type="email" id="email" placeholder="Your Email" className="w-full p-3 border border-brown-600/20 rounded-md bg-cream/50"/>
                    </div>
                    <div>
                        <label htmlFor="message" className="sr-only">Message</label>
                        <textarea id="message" rows={5} placeholder="Your Message" className="w-full p-3 border border-brown-600/20 rounded-md bg-cream/50"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-teal-500 text-white font-poppins font-semibold py-3 rounded-md text-lg hover:bg-teal-600">Send Message</button>
                </form>
            </div>
             <div className="space-y-8">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                     <h3 className="text-2xl font-poppins font-bold text-brown-800 mb-4">Contact Information</h3>
                     <address className="not-italic space-y-3 text-brown-600">
                         <p><strong>Address:</strong> 123 Oasis Lane, Serenity City, 12345</p>
                         <p><strong>Email:</strong> <a href="mailto:contact@urbanoasis.com" className="text-teal-500 hover:underline">contact@urbanoasis.com</a></p>
                         <p><strong>Phone:</strong> <a href="tel:+1234567890" className="text-teal-500 hover:underline">(123) 456-7890</a></p>
                     </address>
                </div>
                 <div className="bg-white p-8 rounded-lg shadow-lg">
                     <h3 className="text-2xl font-poppins font-bold text-brown-800 mb-4">Opening Hours</h3>
                     <ul className="space-y-2 text-brown-600">
                        <li><strong>Café & Games:</strong> Mon-Sun, 8:00 AM - 10:00 PM</li>
                        <li><strong>Wellness:</strong> Mon-Sun, 10:00 AM - 8:00 PM</li>
                     </ul>
                </div>
            </div>
        </div>
         <div className="mt-12">
            <h3 className="text-2xl font-poppins font-bold text-brown-800 mb-4 text-center">Our Location</h3>
            <div className="aspect-w-16 aspect-h-9 bg-gray-300 rounded-lg shadow-lg overflow-hidden">
                <img src="https://picsum.photos/seed/map/1200/600" alt="Map to The Urban Oasis" className="w-full h-full object-cover"/>
            </div>
        </div>
    </SectionWrapper>
  );
};

export default ContactUs;
