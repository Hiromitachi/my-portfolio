import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Code, Palette, Database } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
        "title": "AI-Based Voice-Enabled Skill Gap Analyzer",
        "description": "Built a voice interview platform with 3 services. A React client and Express API send answers to FastAPI, where Sentence Transformers and cosine similarity help generate feedback and a personal learning roadmap.",
        "technologies": [
            "React",
            "Node.js",
            "FastAPI",
            "Python",
            "NLP",
            "AI"
        ],
        "image": "/project-8.svg",
        "subtitle": "Apr 2026 – Jun 2026",
        "liveLink": null,
        "githubLink": null
    },
    {
        "title": "Speech Bloom – Speech Therapy Exercise Application",
        "description": "TypeScript-based speech therapy exercise app featuring guided timers, audio cues, structured voice exercises and rest intervals.",
        "technologies": [
            "TypeScript",
            "Guided timers",
            "Audio cues"
        ],
        "image": "/project-7.svg",
        "subtitle": "",
        "liveLink": null,
        "githubLink": "https://github.com/Hiromitachi/Speech-Bloom"
    },
    {
        "title": "Linux System Maintenance Suite",
        "description": "Automated 3 routine tasks from one Bash menu. It runs system updates, manages backups and monitors logs.",
        "technologies": [
            "Bash",
            "Linux",
            "Automation"
        ],
        "image": "/project-3.svg",
        "subtitle": "Nov 2025",
        "liveLink": null,
        "githubLink": "https://github.com/Hiromitachi/linux-maintenance-project-wipro"
    },
    {
        "title": "AlumniConnect – Government College Alumni Website",
        "description": "Developed during Nirman 2.0 Hackathon at Silicon University. A responsive networking platform for alumni.",
        "technologies": [
            "Node.js",
            "Express.js",
            "MongoDB",
            "Responsive UI"
        ],
        "image": "/project-0.svg",
        "subtitle": "Feb 2025 – Mar 2025",
        "liveLink": "https://my-alumni-pratikksahoos-projects.vercel.app/",
        "githubLink": null
    },
    {
        "title": "Campus Connect",
        "description": "Our team of 4 built a resource guide covering campus locations, notices, study materials and student utilities. I implemented React components, routing and dark mode.",
        "technologies": [
            "React.js",
            "Routing",
            "JSON",
            "Dark Mode"
        ],
        "image": "/project-6.svg",
        "subtitle": "Jan 2025 – Mar 2025",
        "liveLink": "https://campus-connect-phi-six.vercel.app/",
        "githubLink": "https://github.com/Hiromitachi/campus-connect"
    },
    {
        "title": "Journal Web App",
        "description": "Write, revisit, edit and delete daily entries. The Express API supports all four CRUD operations on journal entries in MongoDB.",
        "technologies": [
            "Express.js",
            "Node.js",
            "MongoDB",
            "CRUD"
        ],
        "image": "/project-1.svg",
        "subtitle": "Jun 2025 – Jul 2025",
        "liveLink": null,
        "githubLink": "https://github.com/Hiromitachi/let-s-journal-app"
    },
    {
        "title": "Quiz Web App",
        "description": "Timed quiz with scoring built using HTML, CSS and JavaScript.",
        "technologies": [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "image": "/project-4.svg",
        "subtitle": "",
        "liveLink": "https://hiromitachi.github.io/quiz-app/",
        "githubLink": "https://github.com/Hiromitachi/quiz-app"
    },
    {
        "title": "Snackify",
        "description": "A MERN app for browsing snacks, updating a cart and placing orders.",
        "technologies": [
            "MERN",
            "Dynamic cart",
            "UI"
        ],
        "image": "/project-5.svg",
        "subtitle": "",
        "liveLink": "https://snackifyy.netlify.app/",
        "githubLink": "https://github.com/Hiromitachi/snackify"
    },
    {
        "title": "Portfolio Website",
        "description": "Responsive personal portfolio with interactive animations.",
        "technologies": [
            "Responsive UI",
            "Interactive animations"
        ],
        "image": "/project-2.svg",
        "subtitle": "",
        "liveLink": "https://myportfolio-sumaiya.netlify.app/",
        "githubLink": "https://github.com/Hiromitachi/my-portfolio"
    }
]

  const getIcon = (tech) => {
    if (tech.includes('Node') || tech.includes('Express') || tech.includes('JavaScript')) {
      return <Code className="w-4 h-4" />
    } else if (tech.includes('MongoDB')) {
      return <Database className="w-4 h-4" />
    } else {
      return <Palette className="w-4 h-4" />
    }
  }

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">Projects</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A showcase of my development projects and creative solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card overflow-hidden group"
            >
              <img src={project.image} alt="" loading="lazy" className="w-full h-44 object-cover" />
              {/* Project Content */}
              <div className="p-5">
                <h3 className="text-xl font-bold text-dark mb-2">{project.title}</h3>
                <h4 className="text-primary font-semibold mb-3">{project.subtitle}</h4>
                <p className="text-gray-600 mb-4">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="flex items-center space-x-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {getIcon(tech)}
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-5">
                  {project.liveLink && <a className="flex items-center gap-2 py-3 text-red-800 font-semibold" href={project.liveLink}><ExternalLink size={17}/> Live site</a>}
                  {project.githubLink && <a className="flex items-center gap-2 py-3 text-purple-800 font-semibold" href={project.githubLink}><Github size={17}/> Source code</a>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
