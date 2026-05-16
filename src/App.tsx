import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Snowflake, Phone, Menu, X, MapPin, Clock, Star, SearchCheck, Wrench, ShieldCheck, Droplets, ArrowRight, Instagram, Facebook, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Components ---

const localImageModules = import.meta.glob('../images/*.{png,jpg,jpeg,webp,avif,gif,svg}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;
const localImages = Object.values(localImageModules).sort();
const getLocalImage = (index: number) => {
  if (localImages.length === 0) {
    return '';
  }
  return localImages[index % localImages.length];
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const StickyMobileCTA = () => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4 pb-8 bg-gradient-to-t from-white via-white to-transparent pointer-events-none">
      <div className="container mx-auto flex gap-3 pointer-events-auto">
        <a href="tel:+237652741902" className="flex-1">
          <Button className="w-full h-14 shadow-sf-medium" size="lg">
            <Phone className="w-5 h-4 mr-2" /> Appeler
          </Button>
        </a>
        <a href="#map" className="w-14 h-14 bg-brand-dark text-white rounded-full flex items-center justify-center shadow-sf-medium active:scale-95 transition-transform">
          <MapPin className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
};

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost', size?: 'sm' | 'md' | 'lg' }>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-brand-primary text-white hover:bg-brand-primary-dark shadow-sf-blue',
      secondary: 'bg-brand-dark text-white hover:bg-black',
      outline: 'border-2 border-brand-primary text-brand-primary hover:bg-brand-light',
      ghost: 'text-brand-gray hover:text-brand-dark hover:bg-gray-100',
    };
    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3',
      lg: 'px-8 py-4 text-lg',
    };
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-full font-semibold transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'À Propos', path: '/about' },
    { name: 'Réalisations', path: '/work' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled ? 'glass-nav h-20 shadow-sm' : 'bg-transparent h-24'
    )}>
      <div className="container mx-auto px-6 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform relative overflow-hidden">
            <Snowflake className="text-white w-6 h-6" />
            <div className="absolute top-1 right-1 w-2 h-2 bg-brand-accent rounded-full border border-white" />
          </div>
          <div>
            <span className={cn(
              "font-display font-bold text-xl block leading-none",
              !isScrolled && location.pathname === '/' ? "text-white" : "text-brand-dark"
            )}>
              SCIENTIFIQUE FROID
            </span>
            <span className="text-[10px] font-bold text-brand-secondary tracking-[0.2em] uppercase leading-none">
              Climatisation Auto
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "font-medium transition-colors hover:text-brand-primary",
                !isScrolled && location.pathname === '/' ? "text-white/80" : "text-brand-gray",
                location.pathname === link.path && (isScrolled || location.pathname !== '/' ? "text-brand-primary" : "text-white")
              )}
            >
              {link.name}
            </Link>
          ))}
          <a href="tel:+237652741902">
            <Button size="sm">
              <Phone className="w-4 h-4 mr-2" /> Appeler
            </Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={cn("w-8 h-8", !isScrolled && location.pathname === '/' && !mobileMenuOpen ? "text-white" : "text-brand-dark")} />
          ) : (
            <Menu className={cn("w-8 h-8", !isScrolled && location.pathname === '/' ? "text-white" : "text-brand-dark")} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t p-6 shadow-xl lg:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "text-lg font-semibold py-2 border-b border-gray-50 last:border-0",
                  location.pathname === link.path ? "text-brand-primary" : "text-brand-dark"
                )}
              >
                {link.name}
              </Link>
            ))}
            <a href="tel:+237652741902" className="mt-4">
              <Button className="w-full" size="lg">
                <Phone className="w-5 h-5 mr-2" /> Appeler maintenant
              </Button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-24 lg:pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 text-center md:text-left">
          <div className="space-y-6 flex flex-col items-center md:items-start">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center">
                <Snowflake className="text-white w-6 h-6" />
              </div>
              <span className="font-display font-bold text-xl">SCIENTIFIQUE FROID</span>
            </Link>
            <p className="text-white/60 leading-relaxed max-w-xs">
              Spécialiste en climatisation automobile toutes marques à Yaoundé. Diagnostic, recharge et réparation.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, MessageSquare].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link to="/services" className="hover:text-white transition-colors">Diagnostic complet</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Recharge gaz clim</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Détection de fuite</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Réparation compresseur</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Entretien préventif</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-primary shrink-0" />
                <span>WH23+875, Yaoundé, Cameroun</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-primary shrink-0" />
                <span>+237 652 74 19 02</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-brand-primary shrink-0" />
                <span>Lun - Sam: 08:00 - 19:00</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Localisation</h4>
            <div className="rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 group border border-white/10 h-40">
              <img 
                src={getLocalImage(0)} 
                alt="Map Yaoundé" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© 2026 SCIENTIFIQUE FROID. Tous droits réservés.</p>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-white">Mentions Légales</Link>
            <Link to="#" className="hover:text-white">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

const HomePage = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 hero-gradient text-white">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-secondary rounded-full blur-[120px]" />
        </div>
        
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
              <span className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-white/90">Climatisation auto à Yaoundé</span>
            </div>
            
            <h1 className="text-4xl lg:text-7xl font-bold leading-tight">
              Votre climatisation <br />
              <span className="text-brand-secondary">ne refroidit plus ?</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-white/70 max-w-xl leading-relaxed">
              SCIENTIFIQUE FROID intervient sur les systèmes de climatisation toutes marques. 
              Diagnostic, recharge, entretien et réparation avec une précision technique.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="tel:+237652741902">
                <Button size="lg" className="w-full sm:w-auto">
                  Appeler maintenant
                </Button>
              </a>
              <Link to="/services">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10">
                  Nos services
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-6 pt-8 border-t border-white/10">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-brand-dark bg-gray-200 overflow-hidden">
                    <img src={getLocalImage(i)} alt="Client satisfait" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex text-brand-accent">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm font-medium text-white/60">Expertises validées par nos clients</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/5">
              <img 
                src={getLocalImage(1)} 
                alt="Automotive AC Service" 
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
            </div>

            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 z-20 bg-white p-6 rounded-3xl shadow-sf-medium hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-brand-gray text-xs font-bold uppercase">Ouvert</p>
                  <p className="text-brand-dark font-bold">Jusqu'à 19:00</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }} 
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 z-20 bg-white p-6 rounded-3xl shadow-sf-medium hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                  <Star className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-brand-gray text-xs font-bold uppercase">Note Google</p>
                  <p className="text-brand-dark font-bold text-xl">5.0/5</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-20 bg-brand-light">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Note Google', value: '5.0' },
              { label: 'Avis client', value: '1' },
              { label: 'Ouverture', value: '19:00' },
              { label: 'Marques auto', value: 'Toutes' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-sf-lg shadow-sf-soft text-center space-y-2 group hover:shadow-sf-medium transition-all"
              >
                <div className="text-4xl font-extrabold text-brand-primary group-hover:scale-110 transition-transform inline-block">{stat.value}</div>
                <div className="text-brand-gray font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6 mb-20">
            <h2 className="text-3xl lg:text-5xl font-bold text-brand-dark">
              Une climatisation faible peut cacher <br />
              <span className="text-brand-primary">un vrai problème technique.</span>
            </h2>
            <p className="text-lg text-brand-gray leading-relaxed">
              Quand la climatisation ne refroidit plus correctement, le problème peut venir du gaz, d’une fuite, 
              du compresseur ou du système électrique. Un bon diagnostic permet d’éviter les réparations inutiles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: SearchCheck,
                title: "Air chaud ou faible",
                desc: "Nous vérifions le circuit pour comprendre pourquoi l’air n’est plus suffisamment froid."
              },
              {
                icon: ShieldCheck,
                title: "Perte de performance",
                desc: "Nous contrôlons la pression, le gaz, les composants et l’état général du système."
              },
              {
                icon: Droplets,
                title: "Fuite de gaz",
                desc: "Nous recherchons les fuites avant de proposer une recharge ou une réparation."
              }
            ].map((item, i) => (
              <div key={i} className="space-y-6 p-8 rounded-sf-lg bg-brand-light/50 border border-transparent hover:border-brand-primary/20 hover:bg-white hover:shadow-sf-medium transition-all duration-300">
                <div className="w-16 h-16 bg-white shadow-sf-soft rounded-2xl flex items-center justify-center text-brand-primary">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-brand-dark">{item.title}</h3>
                <p className="text-brand-gray leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-brand-light">
        <div className="container mx-auto px-6 text-center">
          <div className="space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-brand-dark">Nos services en climatisation</h2>
            <p className="text-brand-gray max-w-2xl mx-auto">Interventions précises pour garder votre véhicule confortable toute l'année à Yaoundé.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: SearchCheck,
                title: "Diagnostic Auto",
                desc: "Contrôle complet pour identifier la source réelle de la panne.",
                tags: ["Logiciel", "Pression", "Circuit"]
              },
              {
                icon: Snowflake,
                title: "Recharge Gaz",
                desc: "Recharge du circuit après vérification de l’étanchéité.",
                tags: ["Gaz R134a", "Test froid", "Entretien"]
              },
              {
                icon: Wrench,
                title: "Réparations",
                desc: "Remplacement compresseur, condenseur ou tuyauterie.",
                tags: ["Compresseur", "Fuite", "Technique"]
              },
              {
                icon: ShieldCheck,
                title: "Entretien",
                desc: "Nettoyage et prévention pour éviter les pannes répétées.",
                tags: ["Filtre", "Nettoyage", "Sécurité"]
              }
            ].map((service, i) => (
              <div key={i} className="group bg-white p-8 rounded-[2rem] shadow-sf-soft hover:shadow-sf-medium transition-all duration-500 flex flex-col text-left">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary text-white flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-brand-gray text-sm mb-6 flex-grow">{service.desc}</p>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                  {service.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-brand-primary bg-brand-primary/5 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <div className="cta-gradient rounded-[3rem] p-12 lg:p-24 text-center text-white relative overflow-hidden shadow-sf-medium">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
             <div className="relative z-10 max-w-3xl mx-auto space-y-8">
               <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
                 Votre voiture ne refroidit <br /> plus correctement ?
               </h2>
               <p className="text-xl text-white/80">
                 Ne laissez pas la chaleur gâcher vos trajets. Contactez notre équipe pour un diagnostic rapide à Yaoundé.
               </p>
               <div className="flex flex-col sm:flex-row justify-center gap-6 pt-4">
                 <a href="tel:+237652741902">
                    <Button variant="secondary" size="lg" className="h-16 px-10 text-xl font-bold bg-white text-brand-primary hover:bg-brand-light">
                      Appeler +237 652 74 19 02
                    </Button>
                 </a>
               </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ServicesPage = () => {
  const services = [
    {
      title: "Diagnostic climatisation auto",
      icon: SearchCheck,
      image: getLocalImage(0),
      desc: "Avant toute recharge ou réparation, nous analysons le système pour identifier la cause réelle du problème.",
      benefits: ["Éviter les réparations inutiles", "Identification précise", "Gain de temps", "Économie"],
      included: ["Contrôle pression", "Inspection compresseur", "Vérification circuit", "Analyse panne"]
    },
    {
      title: "Recharge gaz climatisation",
      icon: Snowflake,
      image: getLocalImage(1),
      desc: "Nous rechargeons votre système avec du gaz de qualité après s'être assuré que le circuit ne présente pas de fuite majeure.",
      benefits: ["Froid instantané", "Confort de conduite", "Moins de consommation", "Circuit propre"],
      included: ["Gaz R134a", "Huile compresseur", "Test performance", "Contrôle étanchéité"]
    },
    {
      title: "Réparation clim complexe",
      icon: Wrench,
      image: getLocalImage(2),
      desc: "Intervention sur les pannes lourdes : compresseurs bloqués, condenseurs percés ou problèmes électriques.",
      benefits: ["Pièces d'origine", "Garantie service", "Toutes marques", "Expertise technique"],
      included: ["Compresseur", "Condenseur", "Évaporation", "Filtre habitacle"]
    }
  ];

  return (
    <div className="pt-24 min-h-screen">
      <section className="bg-brand-light py-12 lg:py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center space-y-4 lg:space-y-6">
           <div className="inline-block px-4 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold uppercase tracking-widest leading-relaxed">
             Nos Experts Services
           </div>
           <h1 className="text-4xl lg:text-6xl font-bold text-brand-dark">Des solutions complètes pour votre confort.</h1>
           <p className="text-xl text-brand-gray">Nous intervenons sur toutes les problématiques de système froid automobile à Yaoundé.</p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-12 lg:py-24 space-y-16 lg:space-y-32">
        {services.map((service, i) => (
          <div key={i} className={cn(
            "flex flex-col lg:flex-row items-center gap-16",
            i % 2 !== 0 && "lg:flex-row-reverse"
          )}>
            <div className="flex-1 space-y-8">
               <div className="w-16 h-16 rounded-2xl bg-brand-primary text-white flex items-center justify-center">
                 <service.icon className="w-8 h-8" />
               </div>
               <h2 className="text-4xl font-bold">{service.title}</h2>
               <p className="text-lg text-brand-gray leading-relaxed">{service.desc}</p>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-gray-100">
                  <div className="space-y-4">
                    <h4 className="font-bold uppercase text-xs tracking-wider text-brand-primary">Vos bénéfices</h4>
                    <ul className="space-y-3">
                      {service.benefits.map(b => (
                        <li key={b} className="flex items-center gap-2 text-brand-gray">
                          <ShieldCheck className="w-4 h-4 text-brand-secondary" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-bold uppercase text-xs tracking-wider text-brand-primary">Ce qui est inclus</h4>
                    <ul className="space-y-3">
                      {service.included.map(inc => (
                        <li key={inc} className="flex items-center gap-2 text-brand-gray">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
               </div>
               
               <div className="pt-6">
                 <a href="tel:+237652741902">
                    <Button size="lg" className="gap-2">
                       Demander cette intervention <ArrowRight className="w-5 h-5" />
                    </Button>
                 </a>
               </div>
            </div>
            <div className="flex-1 relative group">
              <div className="absolute inset-0 bg-brand-primary rounded-[3rem] -rotate-3 group-hover:rotate-0 transition-transform duration-500 opacity-10" />
              <img 
                src={service.image} 
                className="w-full aspect-square object-cover rounded-[3rem] relative z-10 shadow-sf-medium" 
                alt={service.title} 
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AboutPage = () => {
  return (
    <div className="pt-24 min-h-screen">
      <section className="bg-brand-light py-24 px-6 text-center">
        <div className="container mx-auto max-w-3xl space-y-6">
          <div className="inline-block px-4 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold uppercase tracking-widest">
            Notre Histoire
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-brand-dark tracking-tight">Un spécialiste local dédié à votre confort.</h1>
          <p className="text-xl text-brand-gray leading-relaxed">
            SCIENTIFIQUE FROID est né de la volonté d'apporter une expertise de précision 
            dans le domaine de la climatisation automobile à Yaoundé.
          </p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
             <div className="absolute -inset-4 bg-brand-primary/10 rounded-[3rem] rotate-3" />
             <img 
               src={getLocalImage(3)} 
               className="w-full h-[600px] object-cover rounded-[3rem] relative z-10 shadow-sf-medium" 
               alt="Atelier Scientifique Froid" 
             />
          </div>
          <div className="space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-dark">Notre Mission</h2>
            <p className="text-lg text-brand-gray leading-relaxed">
              Nous croyons qu'une climatisation fonctionnelle n'est pas un luxe, mais une nécessité pour la sécurité et le bien-être des conducteurs au Cameroun. 
              Notre équipe s'engage à fournir un diagnostic honnête et une réparation durable, quel que soit le modèle de votre véhicule.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
              {[
                { title: "Précision", desc: "Diagnostic rigoureux avant toute recharge." },
                { title: "Fiabilité", desc: "Solutions durables et pièces de qualité." },
                { title: "Rapidité", desc: "Interventions optimisées pour votre temps." },
                { title: "Accueil", desc: "Un service proche de chez vous à Yaoundé." }
              ].map((val, i) => (
                <div key={i} className="space-y-2 border-l-4 border-brand-primary pl-6">
                  <h4 className="font-bold text-brand-dark">{val.title}</h4>
                  <p className="text-sm text-brand-gray">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const WorkPage = () => {
  const projectTemplates = [
    { title: "Diagnostic Mercedes ML", desc: "Recherche de fuite et recharge." },
    { title: "Réparation Toyota Hilux", desc: "Remplacement bobine compresseur." },
    { title: "Entretien SUV Hyundai", desc: "Nettoyage circuit et filtres." },
    { title: "Camion de Transport", desc: "Système froid haute capacité." },
    { title: "Berline Peugeot", desc: "Contrôle pression et gaz R134a." },
    { title: "Range Rover Sport", desc: "Diagnostic traceur UV micro-fuite." }
  ];
  const projects = localImages.map((img, i) => ({
    ...projectTemplates[i % projectTemplates.length],
    img,
  }));

  return (
    <div className="pt-24 min-h-screen pb-24">
       <section className="bg-brand-dark text-white py-24 px-6 text-center">
         <div className="container mx-auto max-w-3xl space-y-6">
           <h1 className="text-5xl font-bold">Nos Réalisations</h1>
           <p className="text-xl text-white/60">Découvrez quelques-unes de nos interventions récentes sur Yaoundé.</p>
         </div>
       </section>

       <section className="container mx-auto px-6 py-24">
         <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {projects.map((p, i) => (
              <motion.div 
                key={i} 
                className="relative group rounded-sf-lg overflow-hidden break-inside-avoid shadow-sf-soft"
                whileHover={{ y: -5 }}
              >
                <img src={p.img} className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700" alt={p.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                   <h3 className="text-white font-bold text-xl mb-2">{p.title}</h3>
                   <p className="text-white/70 text-sm">{p.desc}</p>
                </div>
              </motion.div>
            ))}
         </div>
       </section>
    </div>
  );
};


const ContactPage = () => {
  return (
    <div className="pt-24 min-h-screen">
       <section className="bg-brand-dark text-white py-24 px-6 text-center">
         <div className="container mx-auto max-w-3xl space-y-6">
           <h1 className="text-5xl font-bold">Contactez SCIENTIFIQUE FROID</h1>
           <p className="text-xl text-white/60">Nous sommes à votre disposition à Yaoundé pour tout besoin de climatisation auto.</p>
         </div>
       </section>

       <div className="container mx-auto px-6 -mt-20 mb-24 relative z-10">
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              { icon: Phone, title: "Téléphone", val: "+237 652 74 19 02", btn: "Appeler", href: "tel:+237652741902" },
              { icon: MapPin, title: "Adresse", val: "WH23+875, Yaoundé", btn: "Itinéraire", href: "#map" },
              { icon: Clock, title: "Horaires", val: "Ouvert jusqu'à 19:00", btn: "Disponibilité", href: "tel:+237652741902" }
            ].map((c, i) => (
              <div key={i} className="bg-white p-10 rounded-sf-lg shadow-sf-medium text-center space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-brand-primary/5 text-brand-primary flex items-center justify-center mx-auto">
                   <c.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="text-xl text-brand-gray font-medium">{c.val}</p>
                <a href={c.href} className="block">
                  <Button variant="outline" className="w-full">{c.btn}</Button>
                </a>
              </div>
            ))}
         </div>
       </div>

       <section className="container mx-auto px-6 py-24 border-t border-gray-100" id="map">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
               <div className="space-y-4">
                 <h2 className="text-4xl font-bold text-brand-dark">Nous trouver</h2>
                 <p className="text-lg text-brand-gray">Situé à Yaoundé dans le secteur Ngousso, proche de Blue Sky by Eto’o et TotalEnergies NGOUSSO.</p>
               </div>
               
               <div className="space-y-6 bg-brand-light p-8 rounded-sf-lg">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                       <MapPin className="w-5 h-5" />
                    </div>
                    <p className="font-bold text-brand-dark">WH23+875, Yaoundé, Cameroun</p>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                       <Phone className="w-5 h-5" />
                    </div>
                    <p className="font-bold text-brand-dark">+237 652 74 19 02</p>
                 </div>
               </div>
               
               <a href="tel:+237652741902" className="block">
                 <Button size="lg" className="w-full lg:w-auto h-16">
                    Partir maintenant
                 </Button>
               </a>
            </div>
            
            <div className="h-[350px] lg:h-[500px] bg-gray-100 rounded-sf-lg overflow-hidden relative shadow-sf-blue border-4 border-white">
               <img 
                 src={getLocalImage(4)} 
                 alt="Map view" 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-brand-primary/10 pointer-events-none" />
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="w-12 h-12 bg-brand-primary rounded-full animate-ping opacity-75" />
                    <div className="absolute top-0 left-0 w-12 h-12 bg-brand-primary rounded-full border-4 border-white shadow-xl flex items-center justify-center">
                       <Snowflake className="text-white w-6 h-6" />
                    </div>
                  </div>
               </div>
            </div>
         </div>
       </section>
    </div>
  );
};

// --- App Layout ---

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <StickyMobileCTA />
      </div>
    </Router>
  );
}
