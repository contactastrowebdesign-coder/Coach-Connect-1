import { Star, Dumbbell, Home as HomeIcon, TreePine, Check, Calendar, MapPin, Clock, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import heroImage from "@assets/HEADER_1767870310719.png";
import heroImageMobile from "@assets/HEADER_MOBILE_1767871085993.png";
import servicesBg from "@assets/SECTION_1_1767871776745.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block px-4 py-2 bg-[#FF6A00] text-white text-sm font-medium rounded-full uppercase tracking-wider">
      {children}
    </span>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Accueil", href: "#" },
    { name: "Services", href: "#services" },
    { name: "Abonnements", href: "#subscriptions" },
    { name: "Lieux", href: "#locations" },
    { name: "Coach", href: "#coach" },
    { name: "Contact", href: "#calendar" },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full px-4">
      <div className="hidden md:flex items-center justify-between mx-auto min-w-[80vw] max-w-6xl bg-[#222222]/90 backdrop-blur-md rounded-full px-8 py-3 border border-gray-700/50">
        <div className="text-xl font-bold text-white">
          COACH<span className="text-[#FF6A00]">FIT</span>
        </div>
        
        <div className="flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              data-testid={`link-nav-${link.name.toLowerCase()}`}
              className="text-gray-300 hover:text-[#FF6A00] transition-colors text-sm font-medium"
            >
              {link.name}
            </a>
          ))}
        </div>
        
        <button 
          data-testid="button-nav-join"
          className="bg-[#FF6A00] hover:bg-[#e55f00] text-white text-sm font-semibold px-6 py-2 rounded-full transition-all duration-300"
        >
          Rejoindre
        </button>
      </div>

      <div className="md:hidden flex items-center justify-between bg-[#222222]/90 backdrop-blur-md rounded-2xl px-5 py-3 border border-gray-700/50">
        <div className="text-lg font-bold text-white">
          COACH<span className="text-[#FF6A00]">FIT</span>
        </div>
        
        <button
          data-testid="button-menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="text-white p-2"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-2 bg-[#222222]/95 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-300 hover:text-[#FF6A00] transition-colors text-base font-medium py-2"
                >
                  {link.name}
                </a>
              ))}
              <button 
                className="bg-[#FF6A00] hover:bg-[#e55f00] text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300 mt-2"
              >
                Rejoindre
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function HeroSection() {
  const reviews = [
    { id: 1, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" },
    { id: 2, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face" },
    { id: 3, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face" },
    { id: 4, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face" },
  ];

  return (
    <section 
      data-testid="section-hero"
      className="relative min-h-screen flex items-start md:items-center overflow-hidden"
    >
      <div 
        className="absolute inset-0 hidden md:block"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center right'
        }}
      />
      <div 
        className="absolute inset-0 md:hidden"
        style={{
          backgroundImage: `url(${heroImageMobile})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#222222] via-[#222222]/70 to-transparent hidden md:block" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#222222]/50 hidden md:block" />
      
      <motion.div 
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-32 md:pt-24"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <div className="max-w-xl md:max-w-xl max-md:mx-auto max-md:text-center">
          <motion.p 
            className="text-[#FF6A00] text-xs md:text-sm font-medium tracking-widest uppercase mb-3 md:mb-4"
            variants={fadeInUp}
          >
            Votre salle de sport sur Manduel
          </motion.p>
          
          <motion.h1 
            className="text-xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight"
            variants={fadeInUp}
          >
            <span className="md:hidden">TOUT CE DONT VOUS AVEZ <span className="text-[#FF6A00]">BESOIN</span> POUR DEVENIR <span className="text-[#FF6A00]">FIT</span></span>
            <span className="hidden md:inline">TOUT CE DONT VOUS AVEZ <span className="text-[#FF6A00]">BESOIN</span><br />POUR DEVENIR <span className="text-[#FF6A00]">FIT</span></span>
          </motion.h1>
          
          <motion.p 
            className="hidden min-[400px]:block text-sm md:text-lg text-gray-300 max-w-lg mb-5 md:mb-8 leading-relaxed max-md:mx-auto"
            variants={fadeInUp}
          >
            Un coaching personnalisé pour atteindre vos objectifs. 
            Que vous soyez débutant ou confirmé, je vous accompagne vers la meilleure version de vous-même.
          </motion.p>
          
          <motion.div 
            className="mb-5 md:mb-0 md:mt-10 flex items-center gap-3 md:gap-4 max-md:justify-center"
            variants={fadeInUp}
          >
            <div className="flex -space-x-2">
              {reviews.map((review) => (
                <img 
                  key={review.id}
                  src={review.image}
                  alt="Client"
                  className="w-7 h-7 md:w-9 md:h-9 rounded-full border-2 border-gray-500/50 object-cover"
                />
              ))}
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-400 text-xs md:text-sm">
                <span className="text-white font-medium">+15 avis</span> de clients satisfaits
              </p>
            </div>
          </motion.div>
          
          <motion.button 
            data-testid="button-join"
            className="bg-[#FF6A00] hover:bg-[#e55f00] text-white text-xs md:text-sm font-semibold px-8 md:px-10 py-2 md:py-2.5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#FF6A00]/30"
            variants={fadeInUp}
          >
            Nous Rejoindre
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      id: 1,
      title: "Programme Personnalisé",
      description: "Un plan d'entraînement sur mesure adapté à vos objectifs, votre niveau et votre emploi du temps.",
      cols: 2,
      rows: 1
    },
    {
      id: 2,
      title: "Suivi Nutritionnel",
      description: "Des conseils nutritionnels adaptés pour optimiser vos résultats et adopter de bonnes habitudes alimentaires durables.",
      cols: 2,
      rows: 2
    },
    {
      id: 3,
      title: "Coaching Mental",
      description: "Développez votre mental de champion pour rester motivé.",
      cols: 1,
      rows: 1
    },
    {
      id: 4,
      title: "Suivi En Ligne",
      description: "Restez connecté avec des suivis réguliers à distance.",
      cols: 1,
      rows: 1
    }
  ];

  return (
    <section 
      id="services"
      data-testid="section-services"
      className="relative py-24 overflow-hidden"
      style={{
        backgroundImage: `url(${servicesBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionBadge>1 - Nos services</SectionBadge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-6">
            Ce que nous offrons
          </h2>
        </motion.div>

        <div className="grid grid-cols-4 grid-rows-2 gap-6 auto-rows-[200px]">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              data-testid={`card-service-${service.id}`}
              className={`
                relative p-8 rounded-2xl bg-[#2a2a2a]/80 backdrop-blur-sm border border-[#FF6A00]/20 
                hover:border-[#FF6A00]/50 transition-all duration-300 group overflow-hidden
                ${service.cols === 2 ? 'col-span-2' : 'col-span-1'}
                ${service.rows === 2 ? 'row-span-2' : 'row-span-1'}
              `}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF6A00] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SubscriptionsSection() {
  const plans = [
    {
      id: 1,
      name: "Starter",
      price: "49",
      period: "/mois",
      features: [
        "2 séances par semaine",
        "Programme personnalisé",
        "Suivi hebdomadaire",
        "Accès à l'application"
      ],
      popular: false
    },
    {
      id: 2,
      name: "Premium",
      price: "89",
      period: "/mois",
      features: [
        "4 séances par semaine",
        "Programme personnalisé",
        "Suivi nutritionnel",
        "Coaching mental",
        "Support WhatsApp 7j/7",
        "Accès à l'application"
      ],
      popular: true
    },
    {
      id: 3,
      name: "Elite",
      price: "149",
      period: "/mois",
      features: [
        "Séances illimitées",
        "Programme sur mesure",
        "Plan nutritionnel complet",
        "Coaching mental avancé",
        "Support prioritaire 24/7",
        "Accès VIP à tous les événements"
      ],
      popular: false
    }
  ];

  return (
    <section id="subscriptions" data-testid="section-subscriptions" className="py-24 bg-[#222222]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionBadge>2 - Les abonnements</SectionBadge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-6">
            Choisissez votre formule
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              data-testid={`card-plan-${plan.id}`}
              className={`
                relative p-8 rounded-3xl transition-all duration-300
                ${plan.popular 
                  ? 'bg-gradient-to-b from-[#FF6A00]/20 to-[#2a2a2a] border-2 border-[#FF6A00] scale-105' 
                  : 'bg-[#2a2a2a] border border-gray-700 hover:border-[#FF6A00]/50'
                }
              `}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#FF6A00] text-white text-sm font-bold px-4 py-1 rounded-full">
                    POPULAIRE
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-bold text-white">{plan.price}€</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-[#FF6A00] flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button 
                data-testid={`button-subscribe-${plan.id}`}
                className={`
                  w-full py-2.5 rounded-full font-semibold transition-all duration-300
                  ${plan.popular 
                    ? 'bg-[#FF6A00] text-white hover:bg-[#e55f00]' 
                    : 'bg-transparent border-2 border-[#FF6A00] text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white'
                  }
                `}
              >
                Réserver
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationsSection() {
  const locations = [
    {
      id: 1,
      title: "En Salle",
      icon: Dumbbell,
      description: "Entraînez-vous dans un environnement équipé avec tout le matériel nécessaire.",
      extra: null
    },
    {
      id: 2,
      title: "À Domicile",
      icon: HomeIcon,
      description: "Je me déplace chez vous pour des séances dans le confort de votre maison.",
      extra: "+ Frais de déplacement"
    },
    {
      id: 3,
      title: "En Extérieur",
      icon: TreePine,
      description: "Profitez du plein air pour des séances dynamiques en nature ou en ville.",
      extra: "+ Frais de déplacement"
    }
  ];

  return (
    <section id="locations" data-testid="section-locations" className="py-24 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionBadge>3 - Où s'entraîner</SectionBadge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-6">
            Choisissez votre lieu
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {locations.map((location, index) => (
            <motion.div
              key={location.id}
              data-testid={`card-location-${location.id}`}
              className="relative p-8 rounded-3xl bg-[#2a2a2a] border border-gray-700 hover:border-[#FF6A00]/50 transition-all duration-300 group text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-[#FF6A00]/10 flex items-center justify-center group-hover:bg-[#FF6A00]/20 transition-colors">
                <location.icon className="w-10 h-10 text-[#FF6A00]" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">{location.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-4">{location.description}</p>
              
              {location.extra && (
                <span className="inline-block px-4 py-2 bg-[#FF6A00]/10 text-[#FF6A00] text-sm font-medium rounded-full">
                  {location.extra}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteSection() {
  return (
    <section data-testid="section-quote" className="py-32 bg-[#222222] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FF6A00] rounded-full blur-3xl" />
      </div>
      
      <motion.div 
        className="max-w-5xl mx-auto px-6 text-center relative z-10"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <div className="text-6xl text-[#FF6A00] mb-8">"</div>
        <blockquote className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight uppercase tracking-wide">
          Certains veulent que ça arrive, d'autres aimeraient que ça arrive. Et d'autres{" "}
          <span className="text-[#FF6A00]">font que ça arrive.</span>
        </blockquote>
        <div className="text-6xl text-[#FF6A00] mt-8 rotate-180">"</div>
        <p className="text-gray-400 text-xl mt-8">— Michael Jordan</p>
      </motion.div>
    </section>
  );
}

function CoachSection() {
  return (
    <section id="coach" data-testid="section-coach" className="py-24 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionBadge>4 - Votre coach</SectionBadge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-6">
            À propos de moi
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?w=600&q=80"
                alt="Coach sportif"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-4 border-[#FF6A00] rounded-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              Passionné par la transformation physique et mentale
            </h3>
            <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
              <p>
                Avec plus de 10 ans d'expérience dans le coaching sportif, j'ai accompagné des centaines de personnes vers leurs objectifs fitness.
              </p>
              <p>
                Ma philosophie est simple : chaque personne est unique et mérite un accompagnement personnalisé. Je ne propose pas de solutions génériques, mais des programmes adaptés à votre mode de vie, vos contraintes et vos ambitions.
              </p>
              <p>
                Diplômé en sciences du sport et certifié en nutrition sportive, je combine expertise technique et approche humaine pour vous aider à atteindre des résultats durables.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 mt-10">
              <div className="text-center">
                <div className="text-4xl font-bold text-[#FF6A00]">10+</div>
                <div className="text-gray-400 mt-2">Années d'expérience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#FF6A00]">500+</div>
                <div className="text-gray-400 mt-2">Clients accompagnés</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#FF6A00]">98%</div>
                <div className="text-gray-400 mt-2">Satisfaction</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CalendarSection() {
  return (
    <section id="calendar" data-testid="section-calendar" className="py-24 bg-[#222222]">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionBadge>5 - Réservation</SectionBadge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-6">
            Réservez votre séance
          </h2>
          <p className="text-gray-400 text-xl mt-4">
            Choisissez un créneau qui vous convient
          </p>
        </motion.div>

        <motion.div
          className="bg-[#2a2a2a] rounded-3xl p-8 border border-gray-700"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <Calendar className="w-8 h-8 text-[#FF6A00]" />
            <span className="text-2xl font-bold text-white">Calendrier FillOut</span>
          </div>
          
          <div className="aspect-video bg-[#1a1a1a] rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-600">
            <div className="text-center">
              <Calendar className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">
                Intégrez votre calendrier FillOut ici
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Remplacez ce bloc par votre widget de réservation
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-xl">
              <Clock className="w-6 h-6 text-[#FF6A00]" />
              <div>
                <div className="text-white font-medium">Durée</div>
                <div className="text-gray-400 text-sm">1h par séance</div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-xl">
              <MapPin className="w-6 h-6 text-[#FF6A00]" />
              <div>
                <div className="text-white font-medium">Lieu</div>
                <div className="text-gray-400 text-sm">À définir ensemble</div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-xl">
              <Star className="w-6 h-6 text-[#FF6A00]" />
              <div>
                <div className="text-white font-medium">Première séance</div>
                <div className="text-gray-400 text-sm">Bilan gratuit</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 bg-[#1a1a1a] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="text-2xl font-bold text-white mb-4">
          COACH<span className="text-[#FF6A00]">FIT</span>
        </div>
        <p className="text-gray-400 mb-8">
          Votre transformation commence ici
        </p>
        <div className="flex justify-center gap-8 text-gray-400">
          <a href="#" className="hover:text-[#FF6A00] transition-colors">Instagram</a>
          <a href="#" className="hover:text-[#FF6A00] transition-colors">Facebook</a>
          <a href="#" className="hover:text-[#FF6A00] transition-colors">TikTok</a>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-gray-500 text-sm">
          © 2026 CoachFit. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#222222]">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <SubscriptionsSection />
      <LocationsSection />
      <QuoteSection />
      <CoachSection />
      <CalendarSection />
      <Footer />
    </main>
  );
}
