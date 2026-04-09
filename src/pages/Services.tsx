import { motion } from 'motion/react';
import { 
  Dumbbell, 
  Zap, 
  Users, 
  Smartphone, 
  Home as HomeIcon, 
  Target,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { SectionHeading, Button } from '@/src/components/Layout';
import { cn } from '@/src/lib/utils';

export const Services = () => {
  const services = [
    {
      id: 'personal',
      icon: <Dumbbell size={48} />,
      title: "The Lab",
      subtitle: "Personal Training",
      desc: "One-on-one high-performance coaching. We analyze your movement, optimize your nutrition, and push you to your absolute limit.",
      features: ["Biometric Tracking", "Custom Programming", "Elite Nutrition", "24/7 Access"],
      color: "bg-burn-red"
    },
    {
      id: 'hiit',
      icon: <Zap size={48} />,
      title: "The Burn",
      subtitle: "HIIT & Conditioning",
      desc: "Our signature high-intensity class. Designed to torch fat and build cardiovascular resilience through explosive movements.",
      features: ["Heart Rate Monitoring", "Team Atmosphere", "Metabolic Fire", "Rapid Results"],
      color: "bg-burn-gray"
    },
    {
      id: 'strength',
      icon: <Target size={48} />,
      title: "The Iron",
      subtitle: "Strength & Power",
      desc: "Master the fundamentals of strength. Focus on compound movements, progressive overload, and building a bulletproof physique.",
      features: ["Olympic Lifting", "Powerlifting", "Hypertrophy", "Form Mastery"],
      color: "bg-burn-red"
    }
  ];

  const pricing = [
    {
      name: "Basic Pro",
      price: "7,500",
      period: "per month",
      features: ["3 Classes / Week", "Open Gym Access", "Standard Support", "Locker Access"],
      recommended: false
    },
    {
      name: "Elite Member",
      price: "15,000",
      period: "per month",
      features: ["Unlimited Classes", "1 PT Session / Month", "Nutrition Guide", "Priority Booking", "Fitness Pro Kit"],
      recommended: true
    },
    {
      name: "Pro Athlete",
      price: "25,000",
      period: "per month",
      features: ["Unlimited Everything", "Weekly PT Sessions", "Custom Meal Prep", "Recovery Lab Access", "24/7 Coach Access"],
      recommended: false
    }
  ];

  return (
    <div className="pt-24 bg-burn-black">
      {/* Header */}
      <section className="py-32 px-6 border-b border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <SectionHeading 
            centered 
            subtitle="Training" 
            title="Elite Disciplines" 
          />
          <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed font-medium uppercase tracking-widest">
            We don't do generic. We do elite. Choose your path to excellence.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 px-6 bg-burn-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-1">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-burn-gray p-16 border border-white/5 hover:bg-burn-red transition-all duration-700"
            >
              <div className="text-burn-red group-hover:text-white mb-10 transition-colors duration-700">
                {service.icon}
              </div>
              <h3 className="text-4xl mb-2 text-white">{service.title}</h3>
              <p className="text-burn-red group-hover:text-white/80 font-display tracking-widest text-sm mb-8 transition-colors duration-700">{service.subtitle}</p>
              <p className="text-gray-500 group-hover:text-white/70 mb-10 leading-relaxed font-medium transition-colors duration-700">
                {service.desc}
              </p>
              <ul className="space-y-4 mb-12">
                {service.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-4 text-sm font-bold text-gray-400 group-hover:text-white transition-colors duration-700">
                    <div className="w-1.5 h-1.5 bg-burn-red group-hover:bg-white rounded-none" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="https://wa.me/254115413496" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" className="p-0 hover:bg-transparent text-burn-red group-hover:text-white font-display tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all duration-700">
                  Join Fitness Pro <ArrowRight size={20} />
                </Button>
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6 bg-coastal-black text-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            centered 
            light
            subtitle="Investment" 
            title="Pricing Packages" 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {pricing.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "p-10 rounded-[3rem] border transition-all duration-500 relative",
                  plan.recommended 
                    ? "bg-ocean border-ocean shadow-2xl shadow-ocean/30 scale-105 z-10" 
                    : "bg-white/5 border-white/10 hover:border-white/30"
                )}
              >
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-vibrant-green text-black text-xs font-black uppercase tracking-widest px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <h4 className="text-xl font-bold mb-2">{plan.name}</h4>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-bold">KES {plan.price}</span>
                  <span className="text-white/60 text-sm">{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 size={18} className={plan.recommended ? "text-white" : "text-vibrant-green"} />
                      <span className={plan.recommended ? "text-white" : "text-gray-300"}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  variant={plan.recommended ? "secondary" : "outline"} 
                  className={cn("w-full", !plan.recommended && "border-white/20 text-white hover:bg-white hover:text-black")}
                >
                  Choose Plan
                </Button>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-gray-500 mt-12 text-sm italic">
            * Custom corporate and group packages available upon request.
          </p>
        </div>
      </section>
    </div>
  );
};
