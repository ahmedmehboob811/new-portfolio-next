import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    toast({
      title: "Message Sent!",
      description: "Thank you for your message. I'll get back to you soon!",
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: "📧",
      label: "Email",
      value: "ahmedmehboob811@gmail.com",
      action: "mailto:mehboob.ahmed@example.com"
    },
    {
      icon: "📱",
      label: "Phone",
      value: "03273604301",
      action: "tel:+923273604301"
    },
    {
      icon: "📍",
      label: "Location",
      value: "Karachi,Pakistan",
      action: null
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "mehboob-ahmed",
      action: "https://linkedin.com/in/mehboob-ahmed"
    }
  ];

  const socialLinks = [
    { name: "GitHub", url: "https://github.com/mehboob-ahmed", icon: "💻" },
    { name: "LinkedIn", url: "https://linkedin.com/in/mehboob-ahmed", icon: "💼" },
    { name: "Twitter", url: "https://twitter.com/mehboob_ahmed", icon: "🐦" },
    { name: "Portfolio", url: "#", icon: "🌐" }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-6 text-glow">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-cyber mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to bring your next project to life? Let's discuss how we can work together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="scroll-reveal">
            <Card className="glass border-0 glow-cyan">
              <CardContent className="p-8">
                <h3 className="text-2xl font-orbitron font-bold text-primary mb-6">
                  Send a Message
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="glass border-primary/20 focus:border-primary"
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="glass border-primary/20 focus:border-primary"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="glass border-primary/20 focus:border-primary"
                    />
                  </div>
                  
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="glass border-primary/20 focus:border-primary min-h-[120px]"
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    className="w-full glow-cyan font-orbitron font-bold text-lg py-3"
                  >
                    Send Message
                  </Button>
                </form>

                <div className="mt-6 pt-6 border-t border-border text-center">
                  <span className="text-xs text-muted-foreground font-mono">
                    &lt;message status="ready-to-send" /&gt;
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="scroll-reveal">
            <Card className="glass border-0 glow-purple mb-8">
              <CardContent className="p-8">
                <h3 className="text-2xl font-orbitron font-bold text-secondary mb-6">
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="text-2xl floating" style={{ animationDelay: `${index * 0.2}s` }}>
                        {info.icon}
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">{info.label}</div>
                        {info.action ? (
                          <a
                            href={info.action}
                            className="text-foreground hover:text-primary transition-colors"
                            target={info.action.startsWith('http') ? '_blank' : undefined}
                            rel={info.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div className="text-foreground">{info.value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="glass border-0 glow-cyan">
              <CardContent className="p-8">
                <h3 className="text-xl font-orbitron font-bold text-primary mb-6">
                  Connect With Me
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="glass hover:glow-purple transition-all duration-300 p-4 h-auto"
                      onClick={() => window.open(social.url, '_blank')}
                    >
                      <div className="text-center">
                        <div className="text-2xl mb-2">{social.icon}</div>
                        <div className="text-sm font-medium">{social.name}</div>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Availability Status */}
        <div className="mt-16 text-center scroll-reveal">
          <Card className="glass border-0 glow-purple max-w-2xl mx-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-accent rounded-full pulse-glow"></div>
                <span className="text-lg font-orbitron font-bold text-accent">Available for Projects</span>
              </div>
              <p className="text-muted-foreground">
                Currently accepting new projects and collaborations. Let's build something amazing together!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;