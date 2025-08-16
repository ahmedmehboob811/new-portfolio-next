import { Card, CardContent } from '@/components/ui/card';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Technologies",
      icon: "🎨",
      skills: [
        { name: "React.js", level: 95, color: "primary" },
        { name: "Next.js", level: 98, color: "secondary" },
        { name: "JavaScript/ES6+", level: 92, color: "accent" },
        { name: "TypeScript", level: 88, color: "primary" },
        { name: "HTML5/CSS3", level: 95, color: "secondary" },
        { name: "Tailwind CSS", level: 92, color: "accent" },
      ]
    },
    {
      title: "Backend Technologies",
      icon: "⚙️",
      skills: [
        { name: "Node.js", level: 90, color: "accent" },
        { name: "Express.js", level: 88, color: "primary" },
        { name: "MongoDB", level: 85, color: "secondary" },
        { name: "Mongoose", level: 87, color: "accent" },
        { name: "RESTful APIs", level: 92, color: "primary" },
        { name: "GraphQL", level: 75, color: "secondary" },
      ]
    },
    {
      title: "Tools & Platforms",
      icon: "🛠️",
      skills: [
        { name: "Git/GitHub", level: 90, color: "secondary" },
        { name: "Docker", level: 80, color: "accent" },
        { name: "AWS/Vercel", level: 85, color: "primary" },
        { name: "Firebase", level: 82, color: "secondary" },
        { name: "Webpack/Vite", level: 78, color: "accent" },
        { name: "Jest/Testing", level: 75, color: "primary" },
      ]
    }
  ];

  const getColorClass = (color: string) => {
    switch (color) {
      case 'primary': return 'bg-primary';
      case 'secondary': return 'bg-secondary';
      case 'accent': return 'bg-accent';
      default: return 'bg-primary';
    }
  };

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-6 text-glow">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-cyber mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Mastering the MERN stack and beyond with specialized focus on Next.js development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="glass border-0 glow-cyan scroll-reveal">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="text-xl font-orbitron font-bold text-primary">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-foreground">
                          {skill.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${getColorClass(skill.color)} transition-all duration-1000 ease-out`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Next.js Specialization Highlight */}
        <div className="mt-16 scroll-reveal">
          <Card className="glass border-0 glow-purple max-w-4xl mx-auto">
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-4">⚡</div>
              <h3 className="text-2xl font-orbitron font-bold text-secondary mb-4">
                Next.js Specialist
              </h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                Advanced expertise in Next.js including Server-Side Rendering (SSR), 
                Static Site Generation (SSG), API Routes, and modern React patterns for 
                optimal performance and SEO.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {['SSR/SSG', 'API Routes', 'App Router', 'Middleware', 'ISR', 'Edge Functions'].map((feature) => (
                  <span
                    key={feature}
                    className="px-4 py-2 glass rounded-full text-sm font-medium text-primary border border-primary/20"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;