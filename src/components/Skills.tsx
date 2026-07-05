'use client'

import { motion } from 'framer-motion'
import { 
  Shield, 
  Terminal, 
  Database, 
  GitBranch, 
  Layers, 
  Boxes, 
  Server, 
  Code,
  Monitor,
  FileSearch
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const Skills = () => {
  const { t } = useLanguage()
  
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Layers className="w-6 h-6" />,
      color: "from-cyber-500 to-cyber-600",
      skills: [
        { name: "React.js", level: 85 },
        { name: "JavaScript (ES6+)", level: 85 },
        { name: "HTML5 & CSS3", level: 90 },
        { name: "Tailwind CSS / Bootstrap", level: 80 },
        { name: "Responsive UI Design", level: 82 }
      ]
    },
    {
      title: "Backend & Databases",
      icon: <Server className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600",
      skills: [
        { name: "Node.js & Express", level: 85 },
        { name: "MongoDB", level: 85 },
        { name: "MySQL", level: 75 },
        { name: "REST API Design", level: 88 },
        { name: "JWT Authentication", level: 85 }
      ]
    },
    {
      title: "Programming & DSA",
      icon: <Code className="w-6 h-6" />,
      color: "from-purple-500 to-purple-600",
      skills: [
        { name: "C++", level: 85 },
        { name: "Data Structures & Algorithms", level: 85 },
        { name: "Python", level: 70 },
        { name: "System Design", level: 75 },
        { name: "Object-Oriented Programming", level: 85 }
      ]
    },
    {
      title: "Tools & Platforms",
      icon: <FileSearch className="w-6 h-6" />,
      color: "from-orange-500 to-orange-600",
      skills: [
        { name: "Git & GitHub", level: 88 },
        { name: "Postman", level: 82 },
        { name: "Docker", level: 65 },
        { name: "Kubernetes", level: 55 },
        { name: "VS Code", level: 90 }
      ]
    }
  ]

  const certifications = [
    { name: "Meta Front-End Developer", icon: "🎓", progress: 100 },
    { name: "247+ LeetCode Problems", icon: "💻", progress: 100 },
    { name: "Smart India Hackathon", icon: "🏆", progress: 100 }
  ]

  const tools = [
    { name: "Git / GitHub", icon: <GitBranch className="w-5 h-5" />, category: "Version Control" },
    { name: "VS Code", icon: <Terminal className="w-5 h-5" />, category: "Code Editor" },
    { name: "Postman", icon: <Monitor className="w-5 h-5" />, category: "API Testing" },
    { name: "MongoDB", icon: <Database className="w-5 h-5" />, category: "Database" },
    { name: "Docker", icon: <Boxes className="w-5 h-5" />, category: "Containerization" },
    { name: "Kubernetes", icon: <Boxes className="w-5 h-5" />, category: "Orchestration" }
  ]

  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            {t('skills.title').split(' ')[0]} <span className="text-cyber-600">{t('skills.title').split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            {t('skills.subtitle')}
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, x: categoryIndex % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-full bg-gradient-to-r ${category.color} text-white mr-4`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-700 dark:text-slate-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-cyber-600 font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 + categoryIndex * 0.2 }}
                        className={`h-3 rounded-full bg-gradient-to-r ${category.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Security Tools */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Developer Tools & Technologies
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {tools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow duration-300 text-center group"
              >
                <div className="text-cyber-600 mb-3 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {tool.icon}
                </div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
                  {tool.name}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {tool.category}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Progress */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-cyber-500 to-blue-600 p-8 rounded-2xl text-white"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">
            Professional Certifications
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl mb-2">{cert.icon}</div>
                <h4 className="font-semibold mb-2">{cert.name}</h4>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${cert.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    className="h-2 bg-white rounded-full"
                  />
                </div>
                <p className="text-cyber-100 text-sm mt-2">Achieved</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Core Competencies Summary
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyber-600 mb-2">6+</div>
                <div className="text-slate-600 dark:text-slate-400">Dev Tools</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
                <div className="text-slate-600 dark:text-slate-400">Technologies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">247+</div>
                <div className="text-slate-600 dark:text-slate-400">LeetCode Problems</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">4</div>
                <div className="text-slate-600 dark:text-slate-400">Skill Categories</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
