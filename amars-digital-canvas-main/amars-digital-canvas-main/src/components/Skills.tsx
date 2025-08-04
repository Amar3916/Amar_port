import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Code2, 
  Globe, 
  Cloud, 
  Database, 
  Brain, 
  Settings,
  Network,
  Users
} from 'lucide-react';

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["C", "Python", "Java (OOP)", "JavaScript", "TypeScript"],
    color: "primary"
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: ["HTML5", "CSS3", "React.js", "Node.js", "Express.js", "MongoDB", "Next.js"],
    color: "accent"
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["AWS (Basic)", "Docker", "Git", "Agile Methodology"],
    color: "primary"
  },
  {
    title: "Backend & Database",
    icon: Database,
    skills: ["REST APIs", "SQL", "Scalable API Design", "MongoDB", "Express.js"],
    color: "accent"
  },
  {
    title: "AI/ML & Automation",
    icon: Brain,
    skills: ["Local LLMs", "AI Automation", "Agentic AI", "n8n", "LLM Studio"],
    color: "primary"
  },
  {
    title: "Tools & Platforms",
    icon: Settings,
    skills: ["VSCode", "Postman", "Notion", "Canva", "Testing Frameworks"],
    color: "accent"
  },
  {
    title: "Networking",
    icon: Network,
    skills: ["Packet Tracer", "VLAN", "OSPF", "Network Simulation", "CCNA"],
    color: "primary"
  },
  {
    title: "Soft Skills",
    icon: Users,
    skills: ["Leadership", "Communication", "Team Management", "Problem Solving"],
    color: "accent"
  }
];

export const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section id="skills" className="py-20 relative">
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
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit for modern software development and innovation
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="p-6 h-full glassmorphism border-card-border hover:glow-primary transition-smooth group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg ${
                      category.color === 'primary' 
                        ? 'bg-primary/10 text-primary' 
                        : 'bg-accent/10 text-accent'
                    } group-hover:scale-110 transition-transform`}>
                      <category.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-lg">{category.title}</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex}
                        variant="secondary"
                        className="text-xs hover:scale-105 transition-transform cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Certifications Section */}
          <motion.div variants={itemVariants} className="mt-16">
            <h3 className="text-2xl font-semibold text-center mb-8">
              <span className="gradient-text">Certifications</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "Tata STRIVE - Communication & Data Visualization",
                "Deloitte - Cybersecurity Essentials", 
                "Cisco CCNA 1, 2, 3 - Routing & Switching",
                "NPTEL - Data Visualization & HR Analytics"
              ].map((cert, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="p-4 text-center glassmorphism border-card-border hover:glow-accent transition-smooth">
                    <p className="text-sm font-medium">{cert}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};