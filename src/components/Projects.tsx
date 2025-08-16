import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack MERN e-commerce application with advanced features including payment integration, inventory management, and real-time notifications.",
      technologies: ["Next.js", "Node.js", "MongoDB", "Stripe", "Socket.io"],
      features: ["Payment Gateway", "Real-time Chat", "Admin Dashboard", "Mobile Responsive"],
      liveUrl: "#",
      githubUrl: "#",
      color: "primary"
    },
    {
      title: "Social Media Dashboard",
      description: "Modern social media management platform with analytics, post scheduling, and multi-platform integration built with the MERN stack.",
      technologies: ["React.js", "Express.js", "MongoDB", "Chart.js", "JWT"],
      features: ["Analytics Dashboard", "Post Scheduler", "User Authentication", "Data Visualization"],
      liveUrl: "#",
      githubUrl: "#",
      color: "secondary"
    },
    {
      title: "Task Management App",
      description: "Collaborative project management tool with real-time updates, team collaboration features, and advanced project tracking capabilities.",
      technologies: ["Next.js", "TypeScript", "MongoDB", "Socket.io", "Tailwind"],
      features: ["Real-time Updates", "Team Collaboration", "File Sharing", "Progress Tracking"],
      liveUrl: "#",
      githubUrl: "#",
      color: "accent"
    },
    {
      title: "Learning Management System",
      description: "Comprehensive LMS platform with course creation, student progress tracking, and interactive learning modules using modern web technologies.",
      technologies: ["Next.js", "Node.js", "MongoDB", "Video.js", "AWS S3"],
      features: ["Course Creation", "Progress Tracking", "Video Streaming", "Certificates"],
      liveUrl: "#",
      githubUrl: "#",
      color: "primary"
    },
    {
      title: "Real Estate Platform",
      description: "Modern real estate listing platform with advanced search, virtual tours, and property management features for agents and buyers.",
      technologies: ["React.js", "Express.js", "MongoDB", "Mapbox", "Cloudinary"],
      features: ["Property Search", "Virtual Tours", "Agent Dashboard", "Map Integration"],
      liveUrl: "#",
      githubUrl: "#",
      color: "secondary"
    },
    {
      title: "Finance Tracker",
      description: "Personal finance management application with expense tracking, budget planning, and financial insights powered by AI analytics.",
      technologies: ["Next.js", "Node.js", "MongoDB", "Chart.js", "AI/ML"],
      features: ["Expense Tracking", "Budget Planning", "AI Insights", "Financial Reports"],
      liveUrl: "#",
      githubUrl: "#",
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
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-6 text-glow">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-cyber mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing my expertise in MERN stack development and Next.js specialization
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className={`glass border-0 ${getGlowClass(project.color)} scroll-reveal hover:scale-105 transition-all duration-500 group`}
            >
              <CardContent className="p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-orbitron font-bold text-primary">
                      {project.title}
                    </h3>
                    <div className="text-2xl floating" style={{ animationDelay: `${index * 0.1}s` }}>
                      🚀
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-secondary mb-2">Tech Stack:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 text-xs bg-muted rounded-full text-foreground border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-secondary mb-2">Key Features:</h4>
                  <div className="space-y-1">
                    {project.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          project.color === 'primary' ? 'bg-primary' :
                          project.color === 'secondary' ? 'bg-secondary' : 'bg-accent'
                        } pulse-glow`}></div>
                        <span className="text-xs text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <Button
                    size="sm"
                    className="flex-1 font-mono text-xs"
                    onClick={() => window.open(project.liveUrl, '_blank')}
                  >
                    Live Demo
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 font-mono text-xs glass hover:glow-purple"
                    onClick={() => window.open(project.githubUrl, '_blank')}
                  >
                    Code
                  </Button>
                </div>

                {/* Code snippet decoration */}
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <span className="text-xs text-muted-foreground font-mono opacity-50">
                      &lt;project status="completed" /&gt;
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-16 text-center scroll-reveal">
          <Card className="glass border-0 glow-purple max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="text-6xl mb-4">📂</div>
              <h3 className="text-2xl font-orbitron font-bold text-secondary mb-4">
                More Projects on GitHub
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Explore my complete portfolio of MERN stack projects and open-source contributions
              </p>
              <Button
                className="glow-cyan font-orbitron font-bold"
                onClick={() => window.open('https://github.com/mehboob-ahmed', '_blank')}
              >
                Visit GitHub Profile
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;