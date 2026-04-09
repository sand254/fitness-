import { motion } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle,
  Send,
  Clock
} from 'lucide-react';
import { SectionHeading, Button } from '@/src/components/Layout';

export const Contact = () => {
  return (
    <div className="pt-24 bg-burn-black">
      {/* Header */}
      <section className="bg-burn-black py-32 px-6 text-white text-center border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-9xl mb-6 italic">CONTACT</h1>
          <p className="text-xl text-gray-400 leading-relaxed font-medium uppercase tracking-widest">
            Get in touch with Fitness Pro today.
          </p>
        </div>
      </section>

      <section className="py-32 px-6 bg-burn-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div>
            <SectionHeading 
              subtitle="The Lab" 
              title="Mombasa HQ" 
            />
            <p className="text-gray-400 text-xl mb-12 leading-relaxed font-medium">
              Located in the heart of Nyali, our facility is designed for those who take their training seriously. 
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-8">
                <div className="w-16 h-16 bg-burn-red/10 border border-burn-red/20 flex items-center justify-center text-burn-red shrink-0">
                  <MapPin size={32} />
                </div>
                <div>
                  <h4 className="text-2xl font-display mb-2 text-white">Location</h4>
                  <p className="text-gray-500 font-medium">Nyali Centre, 2nd Floor</p>
                  <p className="text-gray-500 font-medium">Mombasa, Kenya</p>
                </div>
              </div>

              <div className="flex items-start gap-8">
                <div className="w-16 h-16 bg-burn-red/10 border border-burn-red/20 flex items-center justify-center text-burn-red shrink-0">
                  <Phone size={32} />
                </div>
                <div>
                  <h4 className="text-2xl font-display mb-2 text-white">Direct Line</h4>
                  <p className="text-gray-500 font-medium">0115413496</p>
                  <p className="text-gray-500 font-medium">WhatsApp Available 24/7</p>
                </div>
              </div>

              <div className="flex items-start gap-8">
                <div className="w-16 h-16 bg-burn-red/10 border border-burn-red/20 flex items-center justify-center text-burn-red shrink-0">
                  <Mail size={32} />
                </div>
                <div>
                  <h4 className="text-2xl font-display mb-2 text-white">Email</h4>
                  <p className="text-gray-500 font-medium">maggiesasha01@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="mt-16 p-10 bg-burn-gray border border-white/5">
              <h4 className="text-2xl font-display mb-6 flex items-center gap-4 text-white">
                <Clock className="text-burn-red" size={28} /> Operating Hours
              </h4>
              <div className="space-y-4 text-gray-400 font-medium">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Weekdays</span>
                  <span className="text-white">5:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Saturday</span>
                  <span className="text-white">6:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-burn-red">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-burn-gray p-12 md:p-20 border border-white/5"
          >
            <h3 className="text-4xl mb-10 text-white italic">SEND A MESSAGE</h3>
            <form className="space-y-8">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Your Name"
                  className="w-full bg-burn-black border border-white/10 px-6 py-4 focus:outline-none focus:border-burn-red transition-colors text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Email Address</label>
                <input 
                  type="email" 
                  placeholder="email@example.com"
                  className="w-full bg-burn-black border border-white/10 px-6 py-4 focus:outline-none focus:border-burn-red transition-colors text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Message</label>
                <textarea 
                  rows={5}
                  placeholder="How can we help you reach your goals?"
                  className="w-full bg-burn-black border border-white/10 px-6 py-4 focus:outline-none focus:border-burn-red transition-colors text-white"
                ></textarea>
              </div>
              <Button size="lg" className="w-full gap-4">
                Submit Request <Send size={24} />
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Map Simulation */}
      <section className="h-[500px] bg-gray-200 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="text-ocean mx-auto mb-4" size={48} />
            <h3 className="text-2xl font-bold">Nyali Beach, Mombasa</h3>
            <p className="text-gray-500">Interactive Map Integration Here</p>
          </div>
        </div>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.9!2d39.7!3d-4.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18401234567890ab%3A0x1234567890abcdef!2sNyali%20Beach!5e0!3m2!1sen!2ske!4v1234567890123" 
          className="w-full h-full border-0 grayscale opacity-50"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
};
