import React from "react";
import AboutImage from "../assets/gemini my image.png";
import { Code2, Layers, Database, Wrench, Cpu } from "lucide-react";

const About = () => {
  return (
    <section className="bg-black text-white py-20" id="about">
      <div className="container mx-auto px-6 md:px-16 lg:px-24">
        {/* Title */}
        <h2 className="text-4xl font-bold text-center mb-16">About Me</h2>

        <div className="flex flex-col md:flex-row items-start md:space-x-16">
          {/* Profile Image */}
          <div className="mb-10 md:mb-0">
            <img
              src={AboutImage}
              alt="Chami Narasinghe"
              className="w-72 h-80 rounded-2xl object-cover shadow-lg shadow-green-500/20 hover:scale-105 transform transition duration-300"
            />
          </div>

          {/* Content */}
          <div className="flex-1 text-gray-300">
            <p className="text-lg leading-relaxed mb-8">
              I’m a motivated and detail-oriented{" "}
              <span className="font-bold text-white">
                Software Engineering Undergraduate
              </span>{" "}
              from Matara, Sri Lanka, with hands-on experience in{" "}
             
                front-end, back-end, and mobile development
            
              . Skilled in{" "}
              <span className="font-semibold text-white">
                Java, Spring Boot, React, and SQL
              </span>
              , with strong problem-solving and teamwork abilities. I have
              successfully completed an internship at{" "}
              <span className="font-semibold text-white">SLTMobitel PLC</span>,
              contributing to impactful real-world projects. I’m actively seeking
              opportunities to apply my skills in a dynamic development
              environment.
            </p>

            {/* Skills Section with Icons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4 p-2">
                <Code2 className="text-green-400 w-7 h-7 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-2">
                    Programming Languages
                  </h3>
                  <p>Java, Python, C++, C#</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-2">
                <Layers className="text-green-400 w-7 h-7 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-2">
                    Frameworks & Technologies
                  </h3>
                  <p>Spring Boot, React, Tailwind CSS</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-2">
                <Database className="text-green-400 w-7 h-7 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-2">
                    Databases
                  </h3>
                  <p>MySQL, MongoDB, SQL Server</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-2">
                <Wrench className="text-green-400 w-7 h-7 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-2">
                    Tools
                  </h3>
                  <p>Git, GitHub, Postman, VS Code, IntelliJ</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-2">
                <Cpu className="text-green-400 w-7 h-7 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-2">
                    Other
                  </h3>
                  <p>REST API, UML Diagrams, DSA, OOP</p>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="mt-12 flex justify-around md:justify-between text-center">
              <div>
                <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                  1
                </h3>
                <p className="text-gray-400">Internship Completed</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                  10+
                </h3>
                <p className="text-gray-400">Projects Completed</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                  2+
                </h3>
                <p className="text-gray-400">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
