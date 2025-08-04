import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const About = () => {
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
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-50px" }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Professional Summary */}
            <motion.div variants={itemVariants}>
              <Card className="p-8 glassmorphism border-card-border hover:shadow-glow transition-smooth">
                <h3 className="text-2xl font-heading font-semibold mb-6 gradient-text">Professional Summary</h3>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Hi there! I'm Amarendra Nadh, a web developer passionate about crafting clean and dynamic websites. I specialize in front-end and back-end development using HTML, CSS, JavaScript, and frameworks like React. I thrive on creating user-centric designs and optimizing performance for seamless browsing experiences. Let's collaborate TOGHETER!
                  </p>
                  <p>
                    Network Engineering and Full-Stack Development enthusiast with expertise in 
                    <span className="text-accent font-medium"> AI/ML, MERN stack</span>, and automation.
                  </p>
                  <p>
                    Strong foundation in <span className="text-primary font-medium">computer networking</span>, 
                    data structures, and operating systems. Currently pursuing B.Tech in Computer Science 
                    with a stellar <span className="text-accent font-medium">8.0/10 CGPA</span>.
                  </p>
                  <p>
                    <span className="text-primary font-medium">Founder</span> of a digital marketing startup, 
                    demonstrating entrepreneurial spirit and business acumen. B1 certified in English 
                    communication with experience in cloud platforms and Agile methodologies.
                  </p>
                </div>
              </Card>
            </motion.div>

            {/* Key Highlights */}
            <motion.div variants={itemVariants} className="space-y-6">
              <Card className="p-6 glassmorphism border-card-border">
                <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  🎓 Education Excellence
                </h4>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium">B.Tech Computer Science & Engineering</p>
                    <p className="text-sm text-muted-foreground">Vignan University • CGPA: 8.0/10</p>
                  </div>
                  <div>
                    <p className="font-medium">Perfect 10.0 GPA in 10th Grade</p>
                    <p className="text-sm text-muted-foreground">Dr. KKR Gowtham School</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 glassmorphism border-card-border">
                <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  🏆 Achievements
                </h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">2× Cisco ThingQbator Winner</Badge>
                  <Badge variant="secondary">Startup Founder</Badge>
                  <Badge variant="secondary">Open Source Contributor</Badge>
                  <Badge variant="secondary">150+ Students Impacted</Badge>
                </div>
              </Card>

              <Card className="p-6 glassmorphism border-card-border">
                <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  🚀 Leadership
                </h4>
                <div className="space-y-2">
                  <p className="font-medium">Secretary, Entrepreneurship Cell</p>
                  <p className="text-sm text-muted-foreground">
                    Organized 20+ events • 70% increase in social media reach
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Stats Row */}
          <motion.div 
            variants={itemVariants}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { number: "8.0", label: "CGPA", suffix: "/10" },
              { number: "20+", label: "Events Organized", suffix: "" },
              { number: "150+", label: "Students Helped", suffix: "" },
              { number: "70%", label: "Engagement Increase", suffix: "" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center"
              >
                <Card className="p-6 glassmorphism border-card-border hover:glow-primary transition-smooth">
                  <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                    {stat.number}{stat.suffix}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};