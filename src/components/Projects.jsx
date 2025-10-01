import React from 'react'
import qr from "../assets/qr.png" 
import billing from "../assets/billing.png"
import ghibli from "../assets/ghibili.png"

const projects = [
  {
    id: 1,
    name: "Attendance System using QR",
    technologies: "Java, SQL",
    image: qr,
    github: "https://github.com/ChamiNarasinghe/Attendance_System_QR",
    description: "Developed a QR-based attendance tracking system for educational institutions."
  },
  {
    id: 2,
    name: "Billing Software",
    technologies: "React, Spring Boot, MySQL",
    image: billing ,
    github: "https://github.com/ChamiNarasinghe/Billing-Software",
    description: "Created a full-stack billing system with invoice generation and customer management features."
  },
  {
    id: 3,
    name: "Ghibli AI Generator Website",
    technologies: "React, Java",
    image: ghibli,
    github: "https://github.com/ChamiNarasinghe/ghibli-ai-generator",
    description: "Built a website for generating AI-based text content for various use cases."
  },
]

const Projects = () => {
  return (
    <div className='bg-black text-white py-20' id='projects'>
      <div className='container mx-auto px-8 md:px-16 lg:px-24'>
        <h2 className='text-4xl font-bold text-center mb-12'>My Projects</h2>
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {projects.map(project => (
            <div 
              key={project.id} 
              className='bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105'
            >
              <img 
                src={project.image} 
                alt={project.name} 
                className='rounded-lg mb-4 w-full h-80 object-cover' 
              />
              <h3 className='text-2xl font-bold mb-2'>{project.name}</h3>
              <p className='text-gray-400 mb-2'>{project.technologies}</p>
              <p className='text-gray-300 mb-4 text-sm'>{project.description}</p>
              <a 
                href={project.github} 
                className='inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full' 
                target="_blank" 
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Projects
