import { motion } from 'motion/react';
import { useState } from 'react';
import { SectionHeading } from '@/src/components/Layout';
import { Maximize2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Gallery = () => {
  const [filter, setFilter] = useState('all');

  const images = [
    {
      url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
      category: "training",
      title: "Heavy Squats"
    },
    {
      url: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800",
      category: "training",
      title: "Deadlift Mastery"
    },
    {
      url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800",
      category: "hiit",
      title: "Battle Ropes"
    },
    {
      url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800",
      category: "hiit",
      title: "Box Jumps"
    },
    {
      url: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=800",
      category: "coaching",
      title: "Form Correction"
    },
    {
      url: "https://images.unsplash.com/photo-1599058917233-358384459632?auto=format&fit=crop&q=80&w=800",
      category: "training",
      title: "Bench Press"
    },
    {
      url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800",
      category: "coaching",
      title: "Elite Guidance"
    },
    {
      url: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=800",
      category: "hiit",
      title: "Kettlebell Swings"
    }
  ];

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <div className="pt-24 bg-burn-black">
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <SectionHeading 
            centered 
            subtitle="The Lab" 
            title="Visual Evidence" 
          />
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            {['all', 'training', 'hiit', 'coaching'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-10 py-3 font-display tracking-widest text-sm transition-all border",
                  filter === cat 
                    ? "bg-burn-red text-white border-burn-red shadow-xl shadow-burn-red/20" 
                    : "bg-transparent text-gray-500 border-white/10 hover:border-white/30"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
            {filteredImages.map((img, i) => (
              <motion.div
                layout
                key={img.url}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[4/5] overflow-hidden"
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-burn-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-left">
                  <p className="text-burn-red text-xs font-bold uppercase tracking-[0.2em] mb-2">{img.category}</p>
                  <h4 className="text-white font-display text-2xl tracking-widest">{img.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed Simulation */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-3xl mb-8">Follow the Journey on Instagram</h3>
          <a 
            href="#" 
            className="text-ocean text-xl font-display font-black hover:text-vibrant-green transition-colors"
          >
            @FitnessProMombasa
          </a>
        </div>
      </section>
    </div>
  );
};
