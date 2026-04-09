import { motion } from 'motion/react';
import { 
  Dumbbell, 
  Zap, 
  Users, 
  Calendar, 
  ArrowRight,
  Star,
  Quote,
  CheckCircle2,
  Play,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, SectionHeading } from '@/src/components/Layout';
import { cn } from '@/src/lib/utils';

export const Home = () => {
  return (
    <div className="overflow-hidden bg-burn-black">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000" 
            alt="Intense Gym Workout" 
            className="w-full h-full object-cover opacity-50 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-burn-black via-burn-black/20 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-6 py-2 bg-burn-red text-white font-display tracking-[0.3em] text-sm mb-8">
              EST. 2026 // MOMBASA
            </span>
            <h1 className="text-6xl md:text-9xl text-white mb-8 leading-none font-display italic">
              FITNESS <br />
              <span className="text-burn-red">PRO</span>
            </h1>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium uppercase tracking-widest">
              Mombasa's most intense fitness experience. <br />
              No excuses. Just results.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="https://wa.me/254115413496" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button size="lg" variant="primary" className="w-full sm:w-auto">Start Your Journey</Button>
              </a>
              <Link to="/services" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-black">
                  View Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-32 px-6 bg-burn-black border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 border-l-4 border-t-4 border-burn-red -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=1000" 
              alt="Elite Trainer" 
              className="grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-10 right-10 bg-burn-red p-8 text-white">
              <p className="text-5xl font-display">100%</p>
              <p className="text-xs uppercase font-bold tracking-widest">Commitment</p>
            </div>
          </motion.div>

          <div>
            <SectionHeading 
              subtitle="The Club" 
              title="Where Elite Physiques are Built" 
            />
            <p className="text-gray-400 text-xl mb-10 leading-relaxed font-medium">
              Fitness Pro isn't just a gym. It's a high-performance lab where we strip away the noise and focus on one thing: **Excellence**. 
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              {[
                { title: "High Intensity", desc: "Pushing you beyond your perceived limits." },
                { title: "Expert Coaching", desc: "Scientific approach to every movement." },
                { title: "Elite Community", desc: "Surround yourself with winners." },
                { title: "State-of-the-art", desc: "The best equipment in the coast." }
              ].map((item, i) => (
                <div key={i} className="border-l-2 border-burn-red pl-6">
                  <h4 className="text-xl mb-2 text-white">{item.title}</h4>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
            <Link to="/about">
              <Button variant="ghost" className="group p-0 hover:bg-transparent">
                Discover the Club <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={24} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-32 px-6 bg-burn-gray">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            centered 
            subtitle="Training" 
            title="Choose Your Discipline" 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {[
              {
                icon: <Dumbbell className="w-12 h-12" />,
                title: "Strength Lab",
                desc: "Master the big lifts and build raw, functional power.",
                image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800"
              },
              {
                icon: <Zap className="w-12 h-12" />,
                title: "Burn HIIT",
                desc: "High-octane conditioning that torches fat in record time.",
                image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800"
              },
              {
                icon: <Users className="w-12 h-12" />,
                title: "Elite Squad",
                desc: "Semi-private training for those who demand the best.",
                image: "https://ibb.co/JWkBqksr?auto=format&fit=crop&q=80&w=800"
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-[600px] overflow-hidden"
              >
                <img 
                  src={service.image} 
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                  alt={service.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-burn-black/60 group-hover:bg-burn-black/40 transition-all duration-500" />
                <div className="absolute inset-0 p-12 flex flex-col justify-end">
                  <div className="text-burn-red mb-6 transform group-hover:-translate-y-4 transition-transform duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-4xl mb-4 text-white transform group-hover:-translate-y-4 transition-transform duration-500 delay-75">{service.title}</h3>
                  <p className="text-gray-300 mb-8 max-w-xs transform group-hover:-translate-y-4 transition-transform duration-500 delay-100">
                    {service.desc}
                  </p>
                  <Link to="/services" className="text-burn-red font-display tracking-widest flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150">
                    Explore <ChevronRight size={20} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-24 px-6 bg-coastal-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-ocean/10 skew-x-12 -translate-y-20" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <SectionHeading 
              light
              subtitle="Elite Programs" 
              title="Start Your Transformation" 
            />
            <Link to="/programs">
              <Button variant="secondary" size="lg">View All Programs</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {[
              {
                title: "4-Week Coastal Shred",
                duration: "4 Weeks",
                level: "Intermediate",
                image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800",
                features: ["Beach HIIT Sessions", "Custom Meal Plan", "24/7 Support"]
              },
              {
                title: "8-Week Muscle Build",
                duration: "8 Weeks",
                level: "Advanced",
                image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
                features: ["Strength Training", "Protein Guide", "Progress Tracking"]
              }
            ].map((program, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10"
              >
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="h-64 md:h-auto overflow-hidden">
                    <img 
                      src={program.image} 
                      alt={program.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex gap-3 mb-4">
                      <span className="text-xs font-bold bg-ocean/20 text-ocean px-3 py-1 rounded-full uppercase tracking-wider">{program.duration}</span>
                      <span className="text-xs font-bold bg-vibrant-green/20 text-vibrant-green px-3 py-1 rounded-full uppercase tracking-wider">{program.level}</span>
                    </div>
                    <h3 className="text-2xl mb-6">{program.title}</h3>
                    <ul className="space-y-3 mb-8">
                      {program.features.map((f, j) => (
                        <li key={j} className="flex items-center gap-2 text-gray-400 text-sm">
                          <CheckCircle2 size={16} className="text-vibrant-green" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Link to="/programs">
                      <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white hover:text-black">
                        Learn More
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            centered 
            subtitle="Success Stories" 
            title="What Our Clients Say" 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah J.",
                role: "Weight Loss Success",
                text: "Training with Fitness Pro changed my life. The sessions are incredibly motivating and the results speak for themselves!",
                rating: 5
              },
              {
                name: "David K.",
                role: "Muscle Building",
                text: "The personalized approach and attention to detail is unmatched. I've gained more strength in 3 months than in years of solo training.",
                rating: 5
              },
              {
                name: "Fatima A.",
                role: "Online Coaching",
                text: "Even with a busy schedule, the online program kept me on track. The weekly check-ins are exactly what I needed to stay consistent.",
                rating: 5
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-coastal-white p-8 rounded-3xl relative"
              >
                <Quote className="absolute top-6 right-8 text-ocean/10 w-16 h-16" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} size={16} className="fill-vibrant-green text-vibrant-green" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-8 relative z-10">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-ocean rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-coastal-black">{testimonial.name}</h4>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto bg-ocean rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20">
            <img 
              src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover"
              alt="Background"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl mb-8">Ready to Start Your Journey?</h2>
            <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
              Join Mombasa's most energetic fitness community today. Limited spots available for personal training.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="https://wa.me/254115413496" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">Get Started Now</Button>
              </a>
              <Link to="/contact" className="text-white font-bold underline underline-offset-8 hover:text-vibrant-green transition-colors">
                Contact for a Free Consultation
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
