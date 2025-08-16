import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-6 text-glow">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-cyber mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="scroll-reveal">
            <div className="glass p-8 rounded-2xl glow-purple">
              <h3 className="text-2xl font-orbitron font-bold text-primary mb-6">
                Full-Stack MERN Developer
              </h3>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                I'm MEHBOOB AHMED, a passionate Full-Stack Developer specializing in the MERN stack 
                with advanced expertise in Next.js. I create cutting-edge web applications that blend 
                performance, scalability, and stunning user experiences.
              </p>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                With a deep understanding of modern JavaScript frameworks, I transform complex ideas 
                into elegant digital solutions. My expertise spans from responsive frontend interfaces 
                to robust backend architectures.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="text-center p-4 glass rounded-lg">
                  <div className="text-3xl font-orbitron font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </div>
                <div className="text-center p-4 glass rounded-lg">
                  <div className="text-3xl font-orbitron font-bold text-secondary">3+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
              </div>
            </div>
          </div>

          <div className="scroll-reveal">
            <Card className="glass border-0 glow-cyan">
              <CardContent className="p-8">
                <h4 className="text-xl font-orbitron font-bold text-primary mb-6">
                  Core Expertise
                </h4>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-primary rounded-full pulse-glow"></div>
                    <span className="text-foreground">Frontend Development with React & Next.js</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-secondary rounded-full pulse-glow"></div>
                    <span className="text-foreground">Backend APIs with Node.js & Express</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-accent rounded-full pulse-glow"></div>
                    <span className="text-foreground">Database Design & Management (MongoDB)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-primary rounded-full pulse-glow"></div>
                    <span className="text-foreground">Cloud Deployment & DevOps</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-secondary rounded-full pulse-glow"></div>
                    <span className="text-foreground">Performance Optimization</span>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-gradient-purple rounded-lg">
                  <h5 className="font-orbitron font-bold text-white mb-2">Next.js Specialist</h5>
                  <p className="text-sm text-gray-100">
                    Advanced proficiency in Next.js with SSR, SSG, API routes, and modern React patterns
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;