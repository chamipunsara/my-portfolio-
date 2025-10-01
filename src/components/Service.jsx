import React from 'react'

const services = [
  {
    id:1,
    title:"Full-Stack Development",
    description:"Frontend (React, Tailwind CSS) + Backend (Spring Boot, Node.js) with SQL & NoSQL databases."
  },
  {
    id:2,
    title:"Mobile & Web Applications",
    description:"Developing modern, responsive apps with smooth user experience."
  },
  {
    id:3,
    title:"Database Design",
    description:"Designing and managing relational and non-relational databases."
  },
  {
    id:4,
    title:"API Development",
    description:"Building and integrating RESTful APIs for scalable applications."
  },
  {
    id:5,
    title:"Problem Solving",
    description:"Applying DSA, OOP, and UML to create efficient solutions."
  },
  {
    id:6,
    title:"Content & Technical Writing",
    description:"Writing technical documentation and project reports."
  },
];

const Service = () => {
  return (
    <div className='bg-black text-white py-20' id='services'>
      <div className='container mx-auto px-8 md:px-16 lg:px-20'>
        <h2 className='text-4xl font-bold text-center mb-12'>My Services</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {services.map(service => (
            <div key={service.id} className='bg-gray-800 px-6  rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105 pt-10 pb-10 pl-10 pr-10'>
              
              <h3 className='mt-2 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>
                {service.title}
              </h3>
              <p className='mt-2 text-gray-300'>
                {service.description}
              </p>
              <a href="#" className='mt-4 inline-block text-green-400 hover:text-blue-500'>Read More</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Service
