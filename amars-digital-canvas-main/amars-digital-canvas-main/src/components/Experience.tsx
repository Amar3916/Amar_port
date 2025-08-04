import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, TrendingUp, Users, Award } from 'lucide-react';

const experiences = [
  {
    title: "Founder",
    company: "Digital Marketing Startup",
    location: "Tenali, India",
    period: "Jan 2022 – Present",
    type: "Entrepreneurship",
    achievements: [
      "Launched and scaled marketing operations",
      "Boosted client engagement by 60% with optimized content strategies",
      "Built sustainable business model and client relationships"
    ],
    skills: ["Business Development", "Marketing Strategy", "Client Relations", "Leadership"]
  },
  {
    title: "Secretary",
    company: "Entrepreneurship Cell - Vignan University",
    location: "Guntur, India", 
    period: "Aug 2023 – Present",
    type: "Leadership",
    achievements: [
      "Organized 20+ technical and outreach events for student innovators",
      "Led social media initiatives that increased audience reach by 70%",
      "Mentored student entrepreneurs and coordinated startup activities"
    ],
    skills: ["Event Management", "Social Media", "Team Leadership", "Public Speaking"]
  },
  {
    title: "MERN Stack Developer",
    company: "Hackathon Participant",
    location: "Various Locations",
    period: "2023 – 2024",
    type: "Development",
    achievements: [
      "Built and deployed full-stack apps in high-pressure hackathon settings",
      "Led teams that created Farmer Support Portal and University Event Portal",
      "Demonstrated rapid prototyping and agile development skills"
    ],
    skills: ["MERN Stack", "Team Leadership", "Rapid Prototyping", "Problem Solving"]
  }
];

const achievements = [
  {
    title: "2× Winner - Cisco ThingQbator",
    description: "Recognized for innovative IoT solutions and technical excellence",
    icon: Award,
    color: "primary"
  },
  {
    title: "Digital Marketing Startup Founded",
    description: "Successfully launched and scaled a digital marketing business",
    icon: TrendingUp,
    color: "accent"
  },
  {
    title: "150+ Students Impacted",
    description: "Created educational platforms adopted by students",
    icon: Users,
    color: "primary"
  },
  {
    title: "40% API Cost Reduction",
    description: "Optimized by hosting DeepSeek and OpenAI models locally",
    icon: TrendingUp,
    color: "accent"
  }
];

export const Experience = () => {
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
    <section id="experience" className="py-20 relative">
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
              Professional <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Building impactful solutions and leading innovative initiatives
            </p>
          </motion.div>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary opacity-30 hidden md:block"></div>
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <div className="relative">
                    {/* Timeline Dot */}
                    <div className="absolute left-6 top-6 w-4 h-4 bg-primary rounded-full border-4 border-background z-10 hidden md:block glow-primary"></div>
                    
                    {/* Experience Card */}
                    <Card className="ml-0 md:ml-16 p-6 glassmorphism border-card-border hover:glow-primary transition-smooth">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-xl font-semibold gradient-text mb-1">{exp.title}</h3>
                          <p className="text-lg font-medium text-foreground">{exp.company}</p>
                          <div className="flex flex-wrap items-center gap-4 mt-2 text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span className="text-sm">{exp.period}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              <span className="text-sm">{exp.location}</span>
                            </div>
                          </div>
                        </div>
                        <Badge variant="secondary" className="shrink-0">
                          {exp.type}
                        </Badge>
                      </div>

                      {/* Achievements */}
                      <div className="mb-4">
                        <h4 className="font-medium mb-3 text-accent">Key Achievements:</h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="flex items-start gap-2 text-muted-foreground">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0"></div>
                              <span className="text-sm leading-relaxed">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill, skillIndex) => (
                          <Badge 
                            key={skillIndex}
                            variant="outline"
                            className="text-xs border-primary/20 hover:border-primary transition-colors"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements Section */}
          <motion.div variants={itemVariants} className="mt-20">
            <h3 className="text-2xl font-semibold text-center mb-8">
              <span className="gradient-text">Key Achievements</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="p-6 text-center glassmorphism border-card-border hover:glow-accent transition-smooth group">
                    <div className={`inline-flex p-3 rounded-full mb-4 ${
                      achievement.color === 'primary' 
                        ? 'bg-primary/10 text-primary' 
                        : 'bg-accent/10 text-accent'
                    } group-hover:scale-110 transition-transform`}>
                      <achievement.icon className="w-6 h-6" />
                    </div>
                    <h4 className="font-semibold mb-2">{achievement.title}</h4>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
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