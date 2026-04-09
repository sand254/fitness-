import { motion } from 'motion/react';
import { 
  Award, 
  Target, 
  Lightbulb, 
  Heart,
  CheckCircle2,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { SectionHeading, Button } from '@/src/components/Layout';

export const About = () => {
  return (
    <div className="pt-24 bg-burn-black">
      {/* Page Header */}
      <section className="bg-burn-black py-32 px-6 text-white text-center relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 opacity-20 grayscale">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000" 
            alt="About Header" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-9xl mb-6 italic">ABOUT US</h1>
          <p className="text-xl text-gray-400 leading-relaxed font-medium uppercase tracking-[0.2em]">
            Mombasa's premier high-performance fitness destination.
          </p>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-32 px-6 bg-burn-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=1000" 
              alt="Alex - Lead Trainer" 
              className="grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-burn-red p-10 shadow-2xl hidden md:block">
              <h3 className="text-3xl font-display text-white mb-2">Alex Omari</h3>
              <p className="text-white/70 font-bold uppercase tracking-widest text-xs">Founder & Lead Coach</p>
            </div>
          </motion.div>

          <div>
            <SectionHeading 
              subtitle="The Vision" 
              title="Redefining Fitness in Mombasa" 
            />
            <div className="space-y-8 text-gray-400 text-xl leading-relaxed font-medium">
              <p>
                Fitness Pro was born from a simple realization: Mombasa's fitness scene needed a shake-up. We needed a place that wasn't just about "working out," but about **training with purpose**.
              </p>
              <p>
                I've spent over a decade studying human performance. My mission is to bring elite-level coaching and a high-intensity culture to the coast.
              </p>
              <p>
                At Fitness Pro, we don't care about where you start. We only care about how hard you're willing to work to get where you're going.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-16">
              <div className="p-8 bg-burn-gray border border-white/5">
                <Award className="text-burn-red mb-6" size={40} />
                <h4 className="text-xl mb-2 text-white">Certified</h4>
                <p className="text-sm text-gray-500 font-medium">NASM & ACE Master Trainer</p>
              </div>
              <div className="p-8 bg-burn-gray border border-white/5">
                <Heart className="text-burn-red mb-6" size={40} />
                <h4 className="text-xl mb-2 text-white">Results</h4>
                <p className="text-sm text-gray-500 font-medium">1000+ Transformations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Philosophy */}
      <section className="py-24 px-6 bg-coastal-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 p-12 rounded-[3rem] border border-white/10"
            >
              <Target className="text-vibrant-green mb-8" size={48} />
              <h3 className="text-3xl mb-6">Our Mission</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                To provide world-class fitness coaching that is accessible, sustainable, and deeply rooted in the coastal spirit of Mombasa. We aim to build a community where every individual feels empowered to reach their full potential.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 p-12 rounded-[3rem] border border-white/10"
            >
              <Lightbulb className="text-ocean mb-8" size={48} />
              <h3 className="text-3xl mb-6">Training Philosophy</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                We believe in functional movement, progressive overload, and the therapeutic power of nature. Our training isn't just about lifting weights; it's about building a body that can move, endure, and thrive in any environment.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <SectionHeading 
            centered 
            subtitle="Expertise" 
            title="Professional Certifications" 
          />
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            {[
              "NASM Certified Personal Trainer",
              "ACE Health Coach",
              "ISSA Sports Nutritionist",
              "CrossFit Level 2 Trainer",
              "Precision Nutrition Level 1",
              "First Aid & CPR Certified"
            ].map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="px-8 py-4 bg-coastal-white rounded-full border border-gray-100 font-bold text-gray-700 flex items-center gap-3"
              >
                <CheckCircle2 className="text-ocean" size={20} />
                {cert}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
