import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  ChevronRight, 
  Globe2, 
  Lightbulb, 
  TerminalSquare, 
  Mic2, 
  Leaf, 
  ArrowRight,
  Menu,
  X,
  BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import FounderLetter from "@/components/FounderLetter";

// @ts-ignore
import logo1 from "../../../../attached_assets/IMG-20260526-WA0124_1779833589663.jpg";
// @ts-ignore
import logo2 from "../../../../attached_assets/IMG-20260526-WA0126_1779833589697.jpg";

import heroBg from "@/assets/hero-bg.png";
import leadersBg from "@/assets/leaders.png";
import abstractArch from "@/assets/abstract-arch.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b border-transparent ${
          isScrolled 
            ? "bg-primary/95 backdrop-blur-md border-primary-foreground/10 py-3 shadow-lg" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4 group">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-transparent group-hover:border-sidebar-accent transition-colors duration-300 shadow-xl bg-primary">
              <img src={logo1} alt="AJLV Logo" className="w-full h-full object-cover scale-110" />
            </div>
            <div className={`flex flex-col text-white`}>
              <span className="font-serif font-bold text-xl tracking-wide">AJLV</span>
              <span className="text-[0.6rem] tracking-[0.2em] uppercase opacity-80">Académie</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className={`flex gap-6 text-sm font-medium tracking-wide text-white/80`}>
              <a href="#vision" className="hover:text-sidebar-accent transition-colors">Vision</a>
              <a href="#missions" className="hover:text-sidebar-accent transition-colors">Missions</a>
              <a href="#program" className="hover:text-sidebar-accent transition-colors">Programme</a>
            </div>
            <Button 
              className={`rounded-none px-6 py-5 font-medium tracking-wide text-sm ${
                isScrolled 
                  ? "bg-sidebar-accent text-primary hover:bg-white" 
                  : "bg-white text-primary hover:bg-sidebar-accent hover:text-primary"
              }`}
            >
              Rejoindre l'Académie
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-primary pt-24 px-6 pb-6 flex flex-col"
          >
            <div className="flex flex-col gap-8 text-2xl font-serif text-white/90">
              <a href="#vision" onClick={() => setMobileMenuOpen(false)}>Notre Vision</a>
              <a href="#missions" onClick={() => setMobileMenuOpen(false)}>Nos Missions</a>
              <a href="#program" onClick={() => setMobileMenuOpen(false)}>Le Programme</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </div>
            <div className="mt-auto">
              <Button className="w-full bg-sidebar-accent text-primary rounded-none py-6 text-lg">
                Rejoindre l'Académie
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden bg-primary">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 w-full h-full"
        >
          <img 
            src={heroBg} 
            alt="Grand ceremony hall" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
        </motion.div>

        <div className="container relative z-10 mx-auto px-6 text-center text-white mt-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="mb-6 flex justify-center">
              <span className="px-4 py-1 border border-white/20 uppercase tracking-[0.3em] text-xs font-semibold text-sidebar-accent bg-white/5 backdrop-blur-sm">
                Leadership • Innovation • Vision
              </span>
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-[1.1] mb-8"
            >
              Le passé nous inspire,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sidebar-accent to-white">le présent nous forme,</span><br />
              l'avenir nous appartient.
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/70 font-light max-w-2xl mx-auto mb-12"
            >
              L'Académie des Jeunes Leaders Visionnaires forme la prochaine génération d'acteurs du changement en Afrique et dans le monde.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="rounded-none bg-sidebar-accent text-primary hover:bg-white w-full sm:w-auto px-8 py-6 text-base h-auto" data-testid="button-join">
                Rejoindre l'Académie <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-none border-white/30 text-white hover:bg-white/10 w-full sm:w-auto px-8 py-6 text-base h-auto bg-transparent" data-testid="button-learn-more">
                En savoir plus
              </Button>
            </motion.div>

            <motion.button
              variants={fadeInUp}
              onClick={() => setLetterOpen(true)}
              className="mt-10 group inline-flex items-center gap-3 text-white/70 hover:text-sidebar-accent transition-colors mx-auto"
              data-testid="button-open-letter"
            >
              <span className="w-10 h-10 rounded-full border border-white/30 group-hover:border-sidebar-accent flex items-center justify-center transition-colors">
                <BookOpen className="w-4 h-4" />
              </span>
              <span className="text-sm tracking-[0.2em] uppercase font-medium border-b border-dashed border-white/30 group-hover:border-sidebar-accent pb-1">
                Lire la lettre de la Fondatrice
              </span>
            </motion.button>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-white/50">
          <span className="text-xs tracking-widest uppercase mb-2">Découvrir</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </section>

      {/* The Institution Section (Vision) */}
      <section id="vision" className="py-24 md:py-32 bg-background relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-sm font-semibold tracking-widest text-accent uppercase mb-4">L'Institution</motion.h2>
              <motion.h3 variants={fadeInUp} className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
                Une vision d'excellence pour l'Afrique de demain
              </motion.h3>
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-8 leading-relaxed font-light">
                L'AJLV n'est pas qu'une formation. C'est un creuset où se forgent les esprits les plus brillants. Notre ambition est de créer une génération de leaders capables d'innover, d'entreprendre et de transformer positivement leur environnement à l'échelle continentale et mondiale.
              </motion.p>
              <motion.div variants={fadeInUp}>
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-none bg-primary/5 flex items-center justify-center shrink-0">
                    <Globe2 className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl font-serif mb-2">Réseau International</h4>
                    <p className="text-muted-foreground">Connecter les esprits brillants au-delà des frontières pour une synergie globale.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-none bg-primary/5 flex items-center justify-center shrink-0">
                    <TerminalSquare className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl font-serif mb-2">Innovation Continue</h4>
                    <p className="text-muted-foreground">Des méthodes d'avant-garde pour répondre aux défis contemporains.</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="aspect-[4/5] relative overflow-hidden bg-primary/5 p-8 flex items-center justify-center border border-border">
                <div className="absolute inset-0 bg-gradient-to-tr from-background/80 to-transparent z-10" />
                <div className="relative z-20 w-[90%] h-[90%] bg-white rounded-md shadow-2xl p-6 flex items-center justify-center rotate-[-2deg] transition-transform hover:rotate-0 duration-500 overflow-hidden">
                  <img src={logo2} alt="AJLV Brand Mark" className="w-full h-full object-cover scale-[1.3] drop-shadow-sm" />
                </div>
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-sidebar-accent/10 rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-tr-full" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section id="program" className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <img src={abstractArch} alt="" className="w-full h-full object-cover" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <motion.span variants={fadeInUp} className="text-sidebar-accent uppercase tracking-widest text-sm font-semibold mb-4 block">Les Axes Stratégiques</motion.span>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-serif font-bold mb-6">Piliers de Formation</motion.h2>
            <motion.div variants={fadeInUp} className="w-24 h-1 bg-sidebar-accent mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <ChevronRight />, title: "Leadership & Développement", desc: "Forger le caractère et la résilience nécessaires aux grands décideurs." },
              { icon: <Lightbulb />, title: "Innovation & Entrepreneuriat", desc: "Cultiver l'esprit d'initiative pour créer de la valeur économique." },
              { icon: <TerminalSquare />, title: "Numérique & Technologies", desc: "Maîtriser les outils qui redéfinissent notre ère." },
              { icon: <Mic2 />, title: "Communication & Prise de parole", desc: "L'art de l'éloquence pour inspirer et convaincre." },
              { icon: <Leaf />, title: "Impact Social & Durable", desc: "Inscrire l'action dans la durée et le respect de l'environnement." },
            ].map((pillar, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group p-8 border border-white/10 hover:border-sidebar-accent/50 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 cursor-default"
              >
                <div className="w-14 h-14 bg-white/10 flex items-center justify-center text-sidebar-accent mb-6 group-hover:bg-sidebar-accent group-hover:text-primary transition-colors">
                  {pillar.icon}
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">{pillar.title}</h3>
                <p className="text-white/60 font-light leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image break */}
      <section className="h-[60vh] relative flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <img src={leadersBg} alt="Leaders in action" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
        </motion.div>
        <div className="relative z-10 text-center px-6">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">Inspired by the past,<br />shaped by the present,<br /><span className="text-sidebar-accent">building the future.</span></h2>
        </div>
      </section>

      {/* Missions Section */}
      <section id="missions" className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-serif font-bold text-center mb-16"
            >
              Nos Missions Fondamentales
            </motion.h2>

            <div className="space-y-6">
              {[
                "Former au leadership et à l'innovation",
                "Accompagner les projets des jeunes",
                "Développer les compétences du futur",
                "Créer un réseau international de visionnaires",
                "Connecter passé, présent et avenir du leadership"
              ].map((mission, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-6 p-6 bg-background border border-border hover:shadow-md transition-shadow"
                >
                  <span className="text-4xl font-serif font-bold text-accent/20">0{idx + 1}</span>
                  <p className="text-lg md:text-xl font-medium text-foreground">{mission}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact / Inscription */}
      <section id="contact" className="py-24 bg-background relative">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto bg-primary text-white shadow-2xl overflow-hidden flex flex-col md:flex-row">
            <div className="p-12 md:p-16 md:w-5/12 bg-accent/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                 <img src={abstractArch} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-serif font-bold mb-4">Rejoindre l'Académie</h3>
                  <p className="text-white/70 mb-8 font-light">
                    L'admission à l'AJLV est sélective. Nous recherchons des profils démontrant un fort potentiel de leadership et un engagement envers le développement de l'Afrique.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-sm text-white/80">
                    <Globe2 className="text-sidebar-accent w-5 h-5" />
                    <span>Ouvert aux candidats internationaux</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-white/80">
                    <TerminalSquare className="text-sidebar-accent w-5 h-5" />
                    <span>Processus de sélection rigoureux</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-12 md:p-16 md:w-7/12 bg-white text-foreground">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Nom complet</label>
                    <Input className="rounded-none border-border focus-visible:ring-primary" placeholder="Jean Dupont" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <Input type="email" className="rounded-none border-border focus-visible:ring-primary" placeholder="jean@exemple.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Pays de résidence</label>
                  <Input className="rounded-none border-border focus-visible:ring-primary" placeholder="Sénégal, France, Canada..." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Votre vision en quelques mots</label>
                  <Textarea className="rounded-none border-border focus-visible:ring-primary min-h-[120px]" placeholder="Qu'est-ce qui vous motive ?" />
                </div>
                <Button className="w-full rounded-none py-6 bg-primary hover:bg-primary/90 text-white font-medium tracking-wide">
                  Soumettre ma candidature
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <FounderLetter open={letterOpen} onClose={() => setLetterOpen(false)} />

      {/* Footer */}
      <footer className="bg-[#081B36] text-white/60 py-12 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 bg-primary">
                  <img src={logo1} alt="AJLV Logo" className="w-full h-full object-cover scale-110" />
                </div>
                <span className="font-serif font-bold text-xl text-white">AJLV</span>
              </div>
              <p className="max-w-sm mb-6 text-sm">
                Académie des Jeunes Leaders Visionnaires.<br/>
                Formant la prochaine génération d'acteurs du changement.
              </p>
            </div>
            <div>
              <h4 className="text-white font-serif font-bold mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#vision" className="hover:text-sidebar-accent transition-colors">Vision</a></li>
                <li><a href="#missions" className="hover:text-sidebar-accent transition-colors">Missions</a></li>
                <li><a href="#program" className="hover:text-sidebar-accent transition-colors">Programme</a></li>
                <li><a href="#contact" className="hover:text-sidebar-accent transition-colors">Inscription</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-serif font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>contact@ajlv-academie.org</li>
                <li>Réseau International</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <p>© {new Date().getFullYear()} AJLV. Tous droits réservés.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
              <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

