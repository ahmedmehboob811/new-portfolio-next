import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-bg.jpg';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Particle Background */}
      <div className="particles" />
      
      {/* Matrix Effect */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-primary opacity-20 text-xs font-mono animate-matrix"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 2}s`,
            }}
          >
            {Math.random().toString(36).substr(2, 8)}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6 text-center z-10">
        <div className="scroll-reveal">
          <h1 className="text-6xl md:text-8xl font-orbitron font-black mb-6 text-glow animate-gradient bg-gradient-cyber bg-clip-text text-transparent">
            MEHBOOB AHMED
          </h1>
          
          <h2 className="text-2xl md:text-4xl font-space font-light mb-8 text-secondary">
            Full-Stack MERN Developer
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Specialized in Next.js • Building futuristic web applications with cutting-edge technologies
            <br />
            Transforming ideas into digital reality through code
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              size="lg"
              className="glow-cyan font-orbitron font-bold text-lg px-8 py-4 transform-3d hover:scale-105 transition-all duration-300"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="font-orbitron font-bold text-lg px-8 py-4 glass hover:glow-purple transition-all duration-300"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </Button>
          </div>
        </div>

        {/* Floating Tech Icons */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="floating absolute top-1/4 left-1/4 text-4xl opacity-30 text-primary">⚛️</div>
          <div className="floating absolute top-1/3 right-1/4 text-3xl opacity-20 text-secondary" style={{ animationDelay: '1s' }}>🚀</div>
          <div className="floating absolute bottom-1/3 left-1/3 text-5xl opacity-25 text-accent" style={{ animationDelay: '2s' }}>💻</div>
          <div className="floating absolute bottom-1/4 right-1/3 text-3xl opacity-30 text-primary" style={{ animationDelay: '0.5s' }}>⚡</div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;