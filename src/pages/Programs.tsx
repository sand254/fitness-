import { motion } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  Zap, 
  Waves, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { SectionHeading, Button } from '@/src/components/Layout';
import { cn } from '@/src/lib/utils';

export const Programs = () => {
  const programs = [
    {
      title: "The 4-Week Transformation",
      subtitle: "Rapid Results",
      duration: "4 Weeks",
      intensity: "Extreme",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1000",
      desc: "A high-intensity program designed to push your metabolism into overdrive. We use a combination of HIIT, sand sprints, and heavy compound lifts.",
      includes: [
        "6 Sessions per week",
        "Aggressive Nutrition Plan",
        "Daily Performance Tracking",
        "Mental Toughness Coaching"
      ],
      price: "KES 10,000"
    },
    {
      title: "The 8-Week Strength",
      subtitle: "Elite Hypertrophy",
      duration: "8 Weeks",
      intensity: "High",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000",
      desc: "Focus on building a dense, powerful physique. We target every muscle group with scientific precision and progressive overload.",
      includes: [
        "5 Strength Sessions per week",
        "Protein-focused Meal Prep",
        "Supplement Optimization",
        "Monthly Body Composition"
      ],
      price: "KES 18,000"
    }
  ];

  return (
    <div className="pt-24 bg-burn-black">
      {/* Header */}
      <section className="bg-burn-red py-32 px-6 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-9xl mb-6 italic">PROGRAMS</h1>
          <p className="text-xl text-white/80 leading-relaxed font-medium uppercase tracking-widest">
            Structured paths to absolute dominance.
          </p>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-32 px-6 bg-burn-black">
        <div className="max-w-7xl mx-auto space-y-32">
          {programs.map((program, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={cn(
                "flex flex-col lg:flex-row gap-20 items-center",
                i % 2 !== 0 && "lg:flex-row-reverse"
              )}
            >
              <div className="w-full lg:w-1/2 relative">
                <div className="absolute -top-10 -left-10 w-full h-full border-4 border-burn-red/20 -z-10" />
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-10 left-10 bg-burn-red p-8">
                  <p className="text-white font-display text-4xl">{program.price}</p>
                  <p className="text-white/70 text-xs uppercase font-bold tracking-widest">Investment</p>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="flex gap-4 mb-8">
                  <div className="bg-burn-gray px-6 py-2 text-sm font-bold text-white border border-white/10 uppercase tracking-widest">
                    {program.duration}
                  </div>
                  <div className="bg-burn-gray px-6 py-2 text-sm font-bold text-burn-red border border-burn-red/20 uppercase tracking-widest">
                    {program.intensity} Intensity
                  </div>
                </div>
                <h2 className="text-5xl md:text-7xl mb-4 text-white">{program.title}</h2>
                <p className="text-burn-red font-display tracking-widest text-lg mb-8">{program.subtitle}</p>
                <p className="text-gray-400 text-xl mb-10 leading-relaxed font-medium">
                  {program.desc}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                  {program.includes.map((item, j) => (
                    <div key={j} className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-burn-red shrink-0" />
                      <span className="text-gray-300 font-bold text-sm uppercase tracking-wider">{item}</span>
                    </div>
                  ))}
                </div>
                <a href="https://wa.me/254115413496" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="w-full sm:w-auto">Enroll Now</Button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ / Info */}
      <section className="py-24 px-6 bg-coastal-white">
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeading 
            centered 
            subtitle="Common Questions" 
            title="Not sure which program is for you?" 
          />
          <p className="text-gray-600 text-lg mb-10">
            Every body is different. If you're unsure where to start, we offer a free 15-minute consultation to discuss your goals and recommend the best path forward.
          </p>
          <a href="https://wa.me/254115413496" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="lg">Book Free Consultation</Button>
          </a>
        </div>
      </section>
    </div>
  );
};
