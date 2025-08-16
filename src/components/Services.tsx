import { Card, CardContent } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      icon: "🎨",
      title: "Frontend Development",
      description: "Creating stunning, responsive user interfaces with React, Next.js, and modern CSS frameworks.",
      features: ["React.js Applications", "Next.js Development", "Responsive Design", "UI/UX Implementation"],
      color: "primary"
    },
    {
      icon: "⚙️",
      title: "Backend Development",
      description: "Building robust, scalable server-side applications with Node.js, Express, and MongoDB.",
      features: ["RESTful APIs", "Database Design", "Authentication Systems", "Server Optimization"],
      color: "secondary"
    },
    {
      icon: "🚀",
      title: "Full-Stack Solutions",
      description: "End-to-end web application development from concept to deployment.",
      features: ["MERN Stack Apps", "Real-time Features", "Cloud Deployment", "Performance Optimization"],
      color: "accent"
    },
    {
      icon: "📱",
      title: "Next.js Expertise",
      description: "Advanced Next.js development with SSR, SSG, and modern React patterns.",
      features: ["Server-Side Rendering", "Static Site Generation", "API Routes", "Performance Tuning"],
      color: "primary"
    },
    {
      icon: "🔧",
      title: "Technical Consulting",
      description: "Expert guidance on architecture, technology stack selection, and best practices.",
      features: ["Code Review", "Architecture Planning", "Performance Audits", "Team Training"],
      color: "secondary"
    },
    {
      icon: "☁️",
      title: "DevOps & Deployment",
      description: "Seamless deployment and maintenance of applications on cloud platforms.",
      features: ["CI/CD Pipelines", "Cloud Hosting", "Monitoring", "Security Implementation"],
      color: "accent"
    }
  ];

  const getGlowClass = (color: string) => {
    switch (color) {
      case 'primary': return 'glow-cyan';
      case 'secondary': return 'glow-purple';
      case 'accent': return 'glow-cyan';
      default: return 'glow-cyan';
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-6 text-glow">
            Services
          </h2>
          <div className="w-24 h-1 bg-gradient-cyber mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive MERN stack development services to bring your digital vision to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className={`glass border-0 ${getGlowClass(service.color)} scroll-reveal hover:scale-105 transition-all duration-300`}
            >
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-5xl mb-4 floating" style={{ animationDelay: `${index * 0.2}s` }}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-orbitron font-bold text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        service.color === 'primary' ? 'bg-primary' :
                        service.color === 'secondary' ? 'bg-secondary' : 'bg-accent'
                      } pulse-glow`}></div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-border">
                  <div className="text-center">
                    <span className="text-xs text-muted-foreground font-mono">
                      &lt;/ready-to-build&gt;
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center scroll-reveal">
          <Card className="glass border-0 glow-purple max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-orbitron font-bold text-secondary mb-4">
                Ready to Start Your Project?
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Let's discuss how I can help you build your next amazing web application
              </p>
              <div className="text-6xl mb-4">💡</div>
              <p className="text-sm text-muted-foreground font-mono">
                console.log("Let's create something extraordinary together!");
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Services;