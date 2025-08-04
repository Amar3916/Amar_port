import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Send,
  MessageCircle 
} from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "221fa04394@gmail.com",
    href: "mailto:221fa04394@gmail.com"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9618562549",
    href: "tel:+919618562549"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Tenali, Andhra Pradesh, India",
    href: null
  }
];

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/Amar3916",
    color: "primary"
  },
  {
    icon: Linkedin,
    label: "LinkedIn", 
    href: "https://linkedin.com/in/amarendra-nadh-7b2731230",
    color: "accent"
  }
];

export const Contact = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-50px" }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Let's <span className="gradient-text">Connect</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to collaborate on exciting projects or discuss opportunities
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Get in Touch</h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  I'm always open to discussing new opportunities, innovative projects, 
                  or just having a conversation about technology and entrepreneurship. 
                  Feel free to reach out through any of the channels below.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-4">
                {contactInfo.map((contact, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    {contact.href ? (
                      <a 
                        href={contact.href}
                        className="block"
                      >
                        <Card className="p-4 glassmorphism border-card-border hover:glow-primary transition-smooth group cursor-pointer">
                          <div className="flex items-center gap-4">
                            <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                              <contact.icon className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-medium">{contact.label}</p>
                              <p className="text-muted-foreground">{contact.value}</p>
                            </div>
                          </div>
                        </Card>
                      </a>
                    ) : (
                      <Card className="p-4 glassmorphism border-card-border">
                        <div className="flex items-center gap-4">
                          <div className="p-2 rounded-lg bg-primary/10 text-primary">
                            <contact.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium">{contact.label}</p>
                            <p className="text-muted-foreground">{contact.value}</p>
                          </div>
                        </div>
                      </Card>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold mb-4">Connect on Social</h4>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      variants={itemVariants}
                      className={`p-3 rounded-full glassmorphism border-card-border hover:glow-${social.color} transition-smooth group`}
                    >
                      <social.icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <Card className="p-8 glassmorphism border-card-border">
                <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                  <MessageCircle className="w-6 h-6 text-primary" />
                  Send a Message
                </h3>
                
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name
                      </label>
                      <Input 
                        id="name"
                        placeholder="Your name"
                        className="glassmorphism border-card-border"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email
                      </label>
                      <Input 
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        className="glassmorphism border-card-border"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Subject
                    </label>
                    <Input 
                      id="subject"
                      placeholder="What's this about?"
                      className="glassmorphism border-card-border"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <Textarea 
                      id="message"
                      placeholder="Tell me about your project or opportunity..."
                      rows={5}
                      className="glassmorphism border-card-border resize-none"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full glow-primary group"
                  >
                    <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};