const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="text-3xl font-orbitron font-bold text-glow mb-4">
            &lt;MEHBOOB AHMED/&gt;
          </div>
          
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Full-Stack MERN Developer specializing in Next.js • Building the future of web applications
          </p>

          <div className="flex justify-center space-x-6 mb-8">
            <a
              href="https://github.com/mehboob-ahmed"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/mehboob-ahmed"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:mehboob.ahmed@example.com"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Email
            </a>
            <a
              href="https://twitter.com/mehboob_ahmed"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Twitter
            </a>
          </div>

          <div className="border-t border-border pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
              <div>
                © 2024 MEHBOOB AHMED. All rights reserved.
              </div>
              <div className="mt-4 md:mt-0 font-mono">
                console.log("Thanks for visiting! 🚀");
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;