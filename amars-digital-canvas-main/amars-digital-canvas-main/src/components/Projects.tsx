import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Calendar, TrendingUp } from 'lucide-react';

const projects = [
  {
    title: "Automated YouTube Workflow",
    year: "2024",
    description: "Automated 70% of video preparation using custom LLM agents and n8n workflows, saving over 10 hours per week",
    technologies: ["LLM Agents", "n8n", "AI Automation", "Workflow Design"],
    impact: "70% automation, 10+ hours saved weekly",
    category: "AI/Automation"
  },
  {
    title: "Speech Emotion Recognition",
    year: "2024", 
    description: "Trained a model using MFCC and SVM to detect 6 emotions with 85%+ accuracy; integrated into real-time sentiment systems",
    technologies: ["Python", "MFCC", "SVM", "AI/ML", "Real-time Processing"],
    impact: "85%+ accuracy in emotion detection",
    category: "AI/ML"
  },
  {
    title: "Vignan Marketplace",
    year: "2024",
    description: "Built a student-focused platform with JWT login, product listings, and chat system with sub-300ms latency",
    technologies: ["React.js", "Node.js", "MongoDB", "JWT", "Express.js"],
    impact: "Sub-300ms latency, Student marketplace",
    category: "Full-Stack"
  },
  {
    title: "Farmer Support Portal",
    year: "2024",
    description: "Connected farmers to suppliers via a crop sale board, feedback system, and support chat on a scalable web platform",
    technologies: ["MERN Stack", "Real-time Chat", "Scalable Architecture"],
    impact: "Connecting farmers with suppliers",
    category: "Full-Stack"
  },
  {
    title: "University Admin Portal",
    year: "2024",
    description: "Enabled admins to manage clubs, events, and announcements; added analytics features increasing insight by 50%",
    technologies: ["MERN Stack", "Analytics", "Admin Dashboard", "Event Management"],
    impact: "50% increase in operational insights",
    category: "Full-Stack"
  },
  {
    title: "Finance ERP Module",
    year: "2023",
    description: "Digitized paperwork-heavy workflows, reducing manual processes by 40% and improving operational transparency by 70%",
    technologies: ["MERN Stack", "ERP", "Workflow Automation", "Data Management"],
    impact: "40% reduction in manual processes, 70% transparency improvement",
    category: "Enterprise"
  },
  {
    title: "Network Simulation",
    year: "2023",
    description: "Simulated enterprise-level networks with VLANs and OSPF routing, improving packet efficiency by 30%",
    technologies: ["Packet Tracer", "VLAN", "OSPF", "Network Design"],
    impact: "30% packet efficiency improvement",
    category: "Networking"
  }
];

const categories = ["All", "AI/ML", "Full-Stack", "Enterprise", "Networking", "AI/Automation"];

export const Projects = () => {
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
    <section id="projects" className="py-20 relative">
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
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Innovative solutions that demonstrate technical expertise and real-world impact
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="p-6 h-full glassmorphism border-card-border hover:glow-primary transition-smooth group">
                  {/* Project Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {project.category}
                      </Badge>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span className="text-xs">{project.year}</span>
                      </div>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <Github className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl font-semibold mb-3 group-hover:gradient-text transition-colors">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Impact Metrics */}
                  <div className="flex items-center gap-2 mb-4 p-2 rounded-lg bg-accent/10">
                    <TrendingUp className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium text-accent">{project.impact}</span>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex}
                        variant="outline"
                        className="text-xs border-primary/20 hover:border-primary transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* View More Button */}
          <motion.div variants={itemVariants} className="text-center mt-12">
            <Button 
              size="lg" 
              variant="outline" 
              className="glassmorphism border-primary/30 hover:border-primary"
              onClick={() => window.open('https://github.com/Amar3916', '_blank')}
            >
              <Github className="w-5 h-5 mr-2" />
              View All Projects on GitHub
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};