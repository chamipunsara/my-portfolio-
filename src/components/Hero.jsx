import React from 'react'
import HeroImage from "../assets/gemini my image.png"
import LightRays from '../components/LightRays ';
import resume from "../assets/Resume of Chami Narasinghe.pdf"

const Hero = () => {
  return (
    <section className='w-full bg-black' id='home'  >

      <div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <LightRays
    raysOrigin="top-center"
    raysColor="#00ffff"
    raysSpeed={1.5}
    lightSpread={0.8}
    rayLength={1.2}
    followMouse={true}
    mouseInfluence={0.1}
    noiseAmount={0.1}
    distortion={0.05}
    className="custom-rays"
  />
</div>


<div className="absolute inset-0  flex flex-col justify-center items-center text-white text-center z-10 pointer-events-none">
  <img
    src={HeroImage}
    alt=""
    className="mx-auto mb-8 w-48 h-48 rounded-full object-cover transform transition-transform duration-300 hover:scale-105 pointer-events-auto"
  />
  <h1 className="text-4xl font-bold pointer-events-auto">
    I'm{" "}
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
      Chami Narasinghe
    </span>
    , Full-stack Developer
  </h1>
  <p className="mt-4 text-lg text-gray-300 pointer-events-auto">
    I specialize in building modern and responsive web applications.
  </p>
  <div className="mt-8 space-x-4 pointer-events-auto">
    <div className="mt-8 flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0 pointer-events-auto">
  <a
    href="mailto:chaminarasinghe@gmail.com"
    className="w-full md:w-auto bg-gradient-to-r from-green-400 to-blue-500 text-white transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full text-center"
  >
    Contact With Me
  </a>
  <a
  href={resume}          
  download="Chami_Narasinghe_Resume.pdf" 
  className="w-full md:w-auto bg-gradient-to-r from-green-400 to-blue-500 text-white transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full text-center"
>
  Resume
</a>
</div>

  </div>
</div>

    </section>
  )
}

export default Hero