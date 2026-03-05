/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate, useInView } from 'motion/react';
import { 
  Rocket, 
  Users, 
  Briefcase, 
  ChevronRight, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Twitter, 
  Menu, 
  X,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Send,
  Loader2,
  Shield,
  Cpu,
  TrendingUp,
  Target,
  MessageCircle,
  Quote,
  User,
  Handshake,
  UserCheck,
  Building2
} from 'lucide-react';

// --- Types ---
type Page = 'home' | 'about' | 'services' | 'portfolio' | 'blog' | 'contact';

// --- Components ---

const Navbar = ({ activePage, setPage }: { activePage: Page, setPage: (p: Page) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string, id: Page }[] = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Blog', id: 'blog' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark/80 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => setPage('home')}
        >
          <img 
            src="https://ais-pre-kzid4tfbswalguynnrxjp7-522977175891.europe-west2.run.app/api/images/73-0.png" 
            alt="TsehaLab Logo" 
            className="h-12 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setPage(link.id)}
              className={`text-sm font-semibold uppercase tracking-widest transition-colors hover:text-secondary ${activePage === link.id ? 'text-secondary' : 'text-light/80'}`}
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => setPage('contact')}
            className="btn-secondary text-sm py-2 px-6"
          >
            Hire Us
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-light" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => { setPage(link.id); setIsOpen(false); }}
                  className={`text-left text-lg font-semibold ${activePage === link.id ? 'text-secondary' : 'text-light/60'}`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ setPage }: { setPage: (p: Page) => void }) => (
  <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    {/* Background Decorations */}
    <div className="absolute top-0 left-0 w-full h-full -z-10">
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10 pointer-events-none">
        <div className="grid grid-cols-12 h-full w-full">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="border-r border-white/5 h-full" />
          ))}
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block py-1 px-4 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6 border border-primary/20"
        >
          Project-to-Hire Lab
        </motion.span>
        <h1 className="text-5xl lg:text-7xl font-display font-black leading-[1.1] mb-6">
          Transforming <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            Talent
          </span> Into Impact
        </h1>
        <p className="text-lg text-light/60 mb-10 max-w-lg leading-relaxed">
          TsehaLab is a Talent & Growth Connection Lab bridging the gap between graduates and the professional world. We connect high-potential students with companies through mentorship and skill development.
        </p>
        <div className="flex flex-wrap gap-4">
          <button onClick={() => setPage('services')} className="btn-primary flex items-center gap-2">
            Join as Student <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={() => setPage('contact')} className="btn-secondary">
            Submit Project
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative"
      >
        <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1522071823991-b1ae5fe7353f?auto=format&fit=crop&q=80&w=800" 
            alt="Team working" 
            className="w-full h-auto"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
        </div>
        
        {/* Floating Stats Card */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-6 -left-6 glass-card p-6 z-20 shadow-xl"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
              <CheckCircle2 className="text-white" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold">50+</p>
              <p className="text-xs text-light/60 uppercase tracking-wider">Projects Delivered</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const AnimatedCounter = ({ value, suffix }: { value: number, suffix: string }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const animation = animate(count, value, { 
        duration: 2, 
        ease: "easeOut",
        delay: 0.2
      });
      return animation.stop;
    }
  }, [isInView, count, value]);

  useEffect(() => {
    return rounded.on("change", (latest) => setDisplayValue(latest));
  }, [rounded]);

  return <span ref={ref}>{displayValue}{suffix}</span>;
};

const Stats = () => {
  const stats = [
    { label: 'Projects Completed', value: 120, suffix: '+' },
    { label: 'Students Placed', value: 85, suffix: '%' },
    { label: 'Companies Served', value: 40, suffix: '+' },
    { label: 'Mentors Active', value: 15, suffix: '' },
  ];

  return (
    <section className="py-20 bg-dark/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <h3 className="text-4xl md:text-5xl font-display font-black text-primary mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-xs uppercase tracking-[0.2em] text-light/40 font-bold">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      title: 'Student Selection',
      desc: 'We identify high-potential graduates through a rigorous vetting process focused on core skills and hunger for growth.',
      icon: Users,
      color: 'bg-primary'
    },
    {
      title: 'Project Execution',
      desc: 'Students work in agile teams on real-world projects from actual companies, guided by industry mentors.',
      icon: Briefcase,
      color: 'bg-secondary'
    },
    {
      title: 'Outcome Delivery',
      desc: 'Companies receive high-quality deliverables, and students build a proven portfolio that leads to direct hire.',
      icon: Rocket,
      color: 'bg-emerald-500'
    },
    {
      title: 'Talent-to-Company Matching',
      desc: 'We connect high-potential graduates with aligned companies through structured internships, project-based placements, and entry-level opportunities. Our matching process focuses on skills, mindset, and long-term growth potential to ensure mutual success.',
      icon: Handshake,
      color: 'bg-indigo-500'
    },
    {
      title: 'Professional Branding & Career Positioning',
      desc: 'We refine candidates into market-ready professionals through CV optimization, portfolio development, LinkedIn positioning, and strategic interview preparation. We don’t just prepare applications, we shape professional identity.',
      icon: UserCheck,
      color: 'bg-orange-500'
    },
    {
      title: 'Employer Partnership & Talent Pipeline Solutions',
      desc: 'We collaborate with organizations to build customized talent pipelines, providing pre-screened, trained, and performance-oriented young professionals ready to contribute from day one.',
      icon: Building2,
      color: 'bg-blue-500'
    }
  ];

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-black mb-6">How It Works</h2>
          <p className="text-light/60 max-w-2xl mx-auto">
            Our proven 3-step methodology bridges the gap between academic learning and professional excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="glass-card p-10 relative group"
            >
              <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform`}>
                <step.icon className="text-white w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-light/60 leading-relaxed">{step.desc}</p>
              <div className="absolute top-6 right-6 text-5xl font-display font-black opacity-5 group-hover:opacity-10 transition-opacity">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-20 text-center">
          <p className="text-2xl font-display font-black text-light/80 italic">
            "TsehaLab does not simply prepare talent. We engineer professional readiness and measurable impact."
          </p>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      title: 'FinTech Dashboard',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1551288049-bbbda5366391?auto=format&fit=crop&q=80&w=800',
      metrics: '40% Efficiency Increase'
    },
    {
      title: 'E-Commerce App',
      category: 'Mobile Design',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
      metrics: '10k+ Active Users'
    },
    {
      title: 'AI Analytics Tool',
      category: 'Machine Learning',
      image: 'https://images.unsplash.com/photo-1518186239717-2e9b136758e5?auto=format&fit=crop&q=80&w=800',
      metrics: '99% Accuracy Rate'
    }
  ];

  return (
    <section className="py-32 bg-dark/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-black mb-4">Portfolio Highlights</h2>
            <p className="text-light/60 max-w-xl">
              Real projects delivered by our student teams for real companies.
            </p>
          </div>
          <button className="text-secondary font-bold flex items-center gap-2 group">
            View All Projects <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden mb-6 aspect-video">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full">
                    {project.metrics}
                  </span>
                </div>
              </div>
              <p className="text-secondary text-xs font-bold uppercase tracking-widest mb-2">{project.category}</p>
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    } finally {
      setTimeout(() => {
        if (status !== 'sending') setStatus('idle');
      }, 3000);
    }
  };

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-3xl md:text-5xl font-display font-black mb-8">Get In Touch</h2>
          <p className="text-light/60 text-lg mb-12 leading-relaxed">
            Ready to transform your career or find your next star hire? Drop us a message and we'll get back to you within 24 hours.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 glass-card flex items-center justify-center text-primary">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-light/40 font-bold mb-1">Phone</p>
                <p className="text-xl font-bold">+251 928505904</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 glass-card flex items-center justify-center text-secondary">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-light/40 font-bold mb-1">Email</p>
                <p className="text-xl font-bold">tsehayneshbiruh62@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 glass-card flex items-center justify-center text-emerald-500">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-light/40 font-bold mb-1">Location</p>
                <p className="text-xl font-bold">Addis Ababa, Ethiopia</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-light/60">Full Name</label>
                <input 
                  name="name"
                  type="text" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-light/60">Email Address</label>
                <input 
                  name="email"
                  type="email" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-light/60">Subject</label>
              <select name="subject" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors">
                <option className="bg-dark">Join as Student</option>
                <option className="bg-dark">Hire Talent</option>
                <option className="bg-dark">Submit Project</option>
                <option className="bg-dark">General Inquiry</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-light/60">Message</label>
              <textarea 
                name="message"
                rows={4}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="How can we help you?"
              />
            </div>
            
            <button 
              type="submit" 
              disabled={status === 'sending'}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              {status === 'sending' ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : status === 'success' ? (
                <>Success! <CheckCircle2 className="w-5 h-5" /></>
              ) : status === 'error' ? (
                <>Error Sending <X className="w-5 h-5" /></>
              ) : (
                <>Send Message <Send className="w-5 h-5" /></>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => (
  <footer className="bg-dark border-t border-white/5 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <img 
              src="https://ais-pre-kzid4tfbswalguynnrxjp7-522977175891.europe-west2.run.app/api/images/73-0.png" 
              alt="TsehaLab Logo" 
              className="h-10 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-light/40 max-w-sm mb-8">
            TsehaLab transforms talent, passion, and potential into real professional impact. Bridging the gap between graduates and the professional world.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 glass-card flex items-center justify-center hover:text-primary transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/posts/tsehalab_years-ago-and-even-today-graduation-carries-activity-7435144036287586304-lRV-?utm_source=share&utm_medium=member_desktop&rcm=ACoAAElaOpABh880NM8DbnW8XLDGMltJ4bEdok0" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 glass-card flex items-center justify-center hover:text-primary transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 glass-card flex items-center justify-center hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-light/40 text-sm">
            <li><button onClick={() => setPage('home')} className="hover:text-primary transition-colors">Home</button></li>
            <li><button onClick={() => setPage('about')} className="hover:text-primary transition-colors">About Us</button></li>
            <li><button onClick={() => setPage('services')} className="hover:text-primary transition-colors">Services</button></li>
            <li><button onClick={() => setPage('portfolio')} className="hover:text-primary transition-colors">Portfolio</button></li>
            <li><button onClick={() => setPage('blog')} className="hover:text-primary transition-colors">Insights</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Newsletter</h4>
          <p className="text-light/40 text-sm mb-4">Get the latest career tips and tech insights.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email" 
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary flex-1"
            />
            <button className="bg-primary p-2 rounded-lg hover:bg-primary/80 transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-light/20 font-bold uppercase tracking-widest">
        <p>© 2024 TSEHALAB. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-light/40">Privacy Policy</a>
          <a href="#" className="hover:text-light/40">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const PartnersSection = () => {
  const benefits = [
    "Access to pre-vetted, high-potential students",
    "Reduced hiring risk",
    "Fresh ideas and innovative thinking",
    "Sustainable talent pipeline"
  ];

  const partners = [
    { name: "TechCorp", icon: Cpu },
    { name: "Innovate", icon: Rocket },
    { name: "Future Systems", icon: Briefcase },
    { name: "Growth Lab", icon: TrendingUp },
    { name: "Nexus", icon: Target },
    { name: "Alpha", icon: Shield }
  ];

  return (
    <section className="py-32 bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-black mb-6">Building the Future Together</h2>
            <p className="text-light/60 text-lg mb-10 leading-relaxed">
              TsehaLab collaborates with forward-thinking companies and organizations that believe in nurturing emerging talent. We connect them with disciplined, growth-driven students ready to contribute from day one.
            </p>
            <ul className="space-y-4">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-light/80">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="relative">
            <div className="flex overflow-hidden gap-8 py-10">
              <motion.div 
                animate={{ x: [0, -1000] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="flex gap-8 shrink-0"
              >
                {[...partners, ...partners].map((partner, i) => (
                  <div 
                    key={i}
                    className="w-40 h-24 glass-card flex items-center justify-center grayscale hover:grayscale-0 hover:text-primary transition-all duration-300 cursor-pointer group"
                  >
                    <partner.icon className="w-10 h-10 opacity-50 group-hover:opacity-100" />
                  </div>
                ))}
              </motion.div>
            </div>
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-dark to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-dark to-transparent z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

const StudentTraitsSection = () => {
  const traits = [
    { title: "Resilient & Hardworking", desc: "Built to overcome challenges and deliver results.", icon: Shield },
    { title: "Passionate About Technology", desc: "Driven by a deep curiosity for modern tech stacks.", icon: Cpu },
    { title: "Open to Mentorship", desc: "Eager to learn from industry experts and grow.", icon: MessageCircle },
    { title: "Growth-Oriented", desc: "Committed to continuous personal and professional improvement.", icon: TrendingUp },
    { title: "Self-Aware", desc: "Understanding strengths and actively working on weaknesses.", icon: User },
    { title: "Career-Focused", desc: "Disciplined approach to building a long-term career.", icon: Target }
  ];

  return (
    <section className="py-32 bg-dark/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-black mb-6">Where Potential Becomes Professional</h2>
          <p className="text-light/60 max-w-2xl mx-auto">
            Our students are disciplined, curious, and committed to growth. We don’t just connect them to opportunities. We prepare them to thrive in real professional environments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {traits.map((trait, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 group transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,107,53,0.15)] hover:border-secondary/30"
            >
              <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <trait.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{trait.title}</h3>
              <p className="text-light/40 text-sm leading-relaxed">{trait.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialsSection = () => {
  const testimonials = [
    {
      text: "TsehaLab helped me understand my strengths and improve my weaknesses. I gained real experience and confidence. I now feel ready for the professional world.",
      author: "Student Graduate",
      role: "Software Engineer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100"
    },
    {
      text: "Working with TsehaLab gave us access to motivated and prepared students. It reduced our hiring risk and delivered strong potential talent.",
      author: "Partner Company",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
    }
  ];

  return (
    <section className="py-32 bg-light text-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-black mb-4">Voices of Growth</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-xl border border-black/5 relative"
            >
              <Quote className="absolute top-8 right-8 text-primary/10 w-16 h-16" />
              <p className="text-lg italic mb-8 relative z-10 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.author} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold">{t.author}</h4>
                  <p className="text-sm text-black/40">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = ({ setPage }: { setPage: (p: Page) => void }) => (
  <section className="py-32 bg-dark relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />
    </div>

    <div className="max-w-4xl mx-auto px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl font-display font-black mb-8">Ready to Build the Future?</h2>
        <div className="flex flex-wrap justify-center gap-6">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setPage('contact')}
            className="btn-secondary px-10 py-4 text-lg shadow-lg hover:shadow-secondary/20"
          >
            JOIN AS STUDENT
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setPage('contact')}
            className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-primary/20"
          >
            BECOME A PARTNER
          </motion.button>
        </div>
      </motion.div>
    </div>
  </section>
);

const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <Hero setPage={setPage} />
    <Stats />
    <PartnersSection />
    <HowItWorks />
    <StudentTraitsSection />
    <Portfolio />
    <TestimonialsSection />
    <CTASection setPage={setPage} />
    <ContactForm />
  </motion.div>
);

const AboutPage = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="pt-32 pb-20"
  >
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-20 items-center mb-32">
        <div>
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 inline-block">Our Mission</span>
          <h2 className="text-4xl md:text-6xl font-display font-black mb-8">Transforming Talent. Building Futures.</h2>
          <p className="text-light/60 text-lg leading-relaxed mb-8">
            TsehaLab is a Talent & Growth Connection Lab bridging the gap between graduates and the professional world. We connect high-potential, hardworking, and passionate students, including those with exceptional potential, with companies through mentorship, skill development, and career guidance.
          </p>
          <p className="text-light/60 text-lg leading-relaxed mb-8">
            Students gain experience, confidence, and practical skills while discovering their purpose and strengths. Companies access job-ready professionals whose dedication, creativity, and problem-solving mindset drive results. TsehaLab transforms talent, passion, and potential into real professional impact.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div className="glass-card p-6">
              <h4 className="text-secondary font-bold mb-2">The Problem</h4>
              <p className="text-sm text-light/40">Graduates lack real-world experience, making them "risky" hires for companies.</p>
            </div>
            <div className="glass-card p-6">
              <h4 className="text-primary font-bold mb-2">Our Solution</h4>
              <p className="text-sm text-light/40">Hands-on projects + mentorship = Portfolio & deployment skills.</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <img 
            src="https://ais-pre-kzid4tfbswalguynnrxjp7-522977175891.europe-west2.run.app/api/images/73-0.png" 
            alt="Tsehaynesh Biruh - Founder" 
            className="rounded-3xl shadow-2xl border border-white/10 w-full h-auto object-cover aspect-[4/5]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-10 -right-10 glass-card p-8 max-w-xs">
            <p className="italic text-light/60 mb-4">"We don't just teach; we build careers through action."</p>
            <p className="font-bold text-secondary">— Tsehaynesh Biruh</p>
            <p className="text-xs text-light/40">Founder, TsehaLab</p>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-8 border-b border-white/10 bg-white/5">
          <h3 className="text-2xl font-bold">Problem → Solution → Impact</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-widest text-light/40">
                <th className="p-6">Problem</th>
                <th className="p-6">Solution</th>
                <th className="p-6">Result</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                <td className="p-6 font-bold">Students lack experience</td>
                <td className="p-6 text-light/60">Hands-on projects + mentorship</td>
                <td className="p-6 text-emerald-500 font-bold">Portfolio & deployment skills</td>
              </tr>
              <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                <td className="p-6 font-bold">Companies cannot find skilled graduates</td>
                <td className="p-6 text-light/60">Pre-vetted teams deliver real projects</td>
                <td className="p-6 text-emerald-500 font-bold">Reduced hiring risk</td>
              </tr>
              <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                <td className="p-6 font-bold">Underutilized talent</td>
                <td className="p-6 text-light/60">Students work during/after studies</td>
                <td className="p-6 text-emerald-500 font-bold">Early career readiness</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </motion.div>
);

const ServicesPage = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="pt-32 pb-20"
  >
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-display font-black mb-6">How We Work</h2>
        <p className="text-light/60 max-w-2xl mx-auto">Tailored solutions for both ambitious graduates and forward-thinking companies.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mb-20">
        <div className="glass-card p-12 border-t-4 border-primary">
          <div className="w-16 h-16 bg-primary/20 text-primary rounded-2xl flex items-center justify-center mb-8">
            <Users className="w-8 h-8" />
          </div>
          <h3 className="text-3xl font-bold mb-6">For Students</h3>
          <ul className="space-y-4 mb-10">
            {[
              'Real-world project assignments',
              'Agile team collaboration',
              'Industry mentor feedback',
              'Verified portfolio building',
              'Direct hire opportunities'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-light/60">
                <CheckCircle2 className="text-primary w-5 h-5" /> {item}
              </li>
            ))}
          </ul>
          <button className="btn-primary w-full">Apply Now</button>
        </div>

        <div className="glass-card p-12 border-t-4 border-secondary">
          <div className="w-16 h-16 bg-secondary/20 text-secondary rounded-2xl flex items-center justify-center mb-8">
            <Briefcase className="w-8 h-8" />
          </div>
          <h3 className="text-3xl font-bold mb-6">For Companies</h3>
          <ul className="space-y-4 mb-10">
            {[
              'Cost-effective project delivery',
              'Pre-vetted talent pipeline',
              'Zero-risk "try before you hire"',
              'Fresh perspectives on tech',
              'Managed team execution'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-light/60">
                <CheckCircle2 className="text-secondary w-5 h-5" /> {item}
              </li>
            ))}
          </ul>
          <button className="btn-secondary w-full">Submit Project</button>
        </div>
      </div>

      <div className="mt-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-black mb-6">Core Services</h2>
          <p className="text-light/60 max-w-2xl mx-auto">We engineer professional readiness and measurable impact through specialized solutions.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Talent-to-Company Matching',
              desc: 'We connect high-potential graduates with aligned companies through structured internships, project-based placements, and entry-level opportunities. Our matching process focuses on skills, mindset, and long-term growth potential to ensure mutual success.',
              icon: Handshake
            },
            {
              title: 'Professional Branding & Career Positioning',
              desc: 'We refine candidates into market-ready professionals through CV optimization, portfolio development, LinkedIn positioning, and strategic interview preparation. We don’t just prepare applications, we shape professional identity.',
              icon: UserCheck
            },
            {
              title: 'Employer Partnership & Talent Pipeline Solutions',
              desc: 'We collaborate with organizations to build customized talent pipelines, providing pre-screened, trained, and performance-oriented young professionals ready to contribute from day one.',
              icon: Building2
            }
          ].map((service, i) => (
            <div key={i} className="glass-card p-10 border-b-4 border-primary/20 hover:border-primary transition-all">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                <service.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold mb-4">{service.title}</h4>
              <p className="text-sm text-light/60 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

const PortfolioPage = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="pt-32 pb-20"
  >
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-display font-black mb-6">Our Portfolio</h2>
        <p className="text-light/60 max-w-2xl mx-auto">Explore the impact our teams have made across various industries.</p>
      </div>
      <Portfolio />
    </div>
  </motion.div>
);

const BlogPage = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="pt-32 pb-20"
  >
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-display font-black mb-6">Insights & Stories</h2>
        <p className="text-light/60 max-w-2xl mx-auto">Career tips, tech tutorials, and student success stories.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: 'How to Build a Hire-Ready Portfolio',
            category: 'Career',
            date: 'Mar 10, 2024',
            image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800'
          },
          {
            title: 'Top 5 Tech Skills for 2024',
            category: 'Tech Tips',
            date: 'Mar 05, 2024',
            image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800'
          },
          {
            title: 'From Graduate to Lead Engineer',
            category: 'Success Story',
            date: 'Feb 28, 2024',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800'
          }
        ].map((post, i) => (
          <motion.div key={i} className="glass-card overflow-hidden group cursor-pointer">
            <div className="aspect-video overflow-hidden">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-secondary text-xs font-bold uppercase tracking-widest">{post.category}</span>
                <span className="text-light/20 text-xs">{post.date}</span>
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">{post.title}</h3>
              <button className="text-sm font-bold flex items-center gap-2 text-light/60 group-hover:text-light transition-colors">
                Read More <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [page, setPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const renderPage = () => {
    switch(page) {
      case 'home': return <HomePage setPage={setPage} />;
      case 'about': return <AboutPage />;
      case 'services': return <ServicesPage />;
      case 'portfolio': return <PortfolioPage />;
      case 'blog': return <BlogPage />;
      case 'contact': return <ContactForm />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activePage={page} setPage={setPage} />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>
      <Footer setPage={setPage} />
    </div>
  );
}
