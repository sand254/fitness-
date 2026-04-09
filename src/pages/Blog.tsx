import { motion } from 'motion/react';
import { 
  Calendar, 
  User, 
  Tag, 
  ArrowRight,
  Search
} from 'lucide-react';
import { SectionHeading, Button } from '@/src/components/Layout';
import { Link } from 'react-router-dom';

export const Blog = () => {
  const posts = [
    {
      title: "The Science of Hypertrophy",
      excerpt: "How to optimize your training for maximum muscle growth using the latest research in sports science.",
      category: "Training",
      date: "Oct 12, 2023",
      author: "Alex Omari",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Fueling the Burn: Pro Nutrition",
      excerpt: "The exact macro breakdown used by our elite athletes to maintain performance while staying lean.",
      category: "Nutrition",
      date: "Oct 05, 2023",
      author: "Alex Omari",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Mental Toughness in the Lab",
      excerpt: "Why your mindset is the most important tool in your fitness arsenal and how to sharpen it.",
      category: "Mindset",
      date: "Sep 28, 2023",
      author: "Alex Omari",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="pt-24 bg-burn-black">
      {/* Header */}
      <section className="bg-burn-black py-32 px-6 border-b border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <SectionHeading 
            centered 
            subtitle="Insights" 
            title="THE BURN BLOG" 
          />
          <div className="max-w-2xl mx-auto relative mt-12">
            <input 
              type="text" 
              placeholder="Search the archives..." 
              className="w-full bg-burn-gray border border-white/10 px-8 py-5 focus:outline-none focus:border-burn-red text-white font-medium"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-burn-red text-white p-3">
              <Search size={24} />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-32 px-6 bg-burn-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          {posts.map((post, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-[450px] overflow-hidden mb-10">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-8 left-8">
                  <span className="bg-burn-red text-white text-xs font-black uppercase tracking-[0.2em] px-6 py-2">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-8 text-gray-500 text-sm mb-6 font-bold uppercase tracking-widest">
                <div className="flex items-center gap-3">
                  <Calendar size={18} className="text-burn-red" /> {post.date}
                </div>
                <div className="flex items-center gap-3">
                  <User size={18} className="text-burn-red" /> {post.author}
                </div>
              </div>
              <h2 className="text-4xl mb-6 group-hover:text-burn-red transition-colors italic">{post.title}</h2>
              <p className="text-gray-400 text-xl mb-10 leading-relaxed font-medium">
                {post.excerpt}
              </p>
              <Button variant="ghost" className="p-0 hover:bg-transparent text-burn-red font-display tracking-widest flex items-center gap-3 group-hover:gap-5 transition-all duration-500">
                Read Article <ArrowRight size={24} />
              </Button>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-coastal-black rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-64 h-64 bg-ocean rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-vibrant-green rounded-full blur-[100px]" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl mb-6">Join the Coastal Community</h2>
            <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto">
              Subscribe to our newsletter and get the latest fitness tips, beach workout schedules, and healthy recipes delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-vibrant-green transition-colors"
              />
              <Button variant="secondary" size="lg">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
