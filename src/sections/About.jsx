import React from 'react';
import { Code, BookOpen, Coffee, Heart } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "I write maintainable and efficient code following best practices"
    },
    {
      icon: BookOpen,
      title: "Continuous Learning",
      description: "Always exploring new technologies and improving my skills"
    },
    {
      icon: Coffee,
      title: "Problem Solver",
      description: "Love tackling challenges and finding creative solutions"
    },
    {
      icon: Heart,
      title: "User Focused",
      description: "Building applications that provide great user experiences"
    }
  ];

  const technologies = [
    "React", "JavaScript", "Tailwind CSS", "Python", 
    "Java", "Fast API", "HTML/CSS", "Git"
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-emerald-600">Me</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                Hi, I'm Prabesh Poudel
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                A 20-year-old computer science student from Nepal with a passion for creating 
                digital experiences that matter. I'm currently pursuing my studies while 
                diving deep into modern web development technologies.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                My journey in programming started with curiosity and has evolved into a 
                genuine love for building solutions. I enjoy the process of turning ideas 
                into functional applications, especially when they can make someone's life easier.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, working on 
                personal projects, or learning about AI and its applications in solving 
                real-world problems.
              </p>
            </div>

            {/* Technologies */}
            <div className="pt-4">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                Technologies I work with:
              </h4>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium border border-emerald-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content - Highlights */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className="p-6 bg-gray-50 rounded-xl hover:bg-emerald-50 hover:border-emerald-200 border border-transparent transition-all duration-300 group"
                  >
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className="p-3 bg-emerald-100 rounded-lg group-hover:bg-emerald-200 transition-colors duration-300">
                        <IconComponent size={24} className="text-emerald-600" />
                      </div>
                      <h4 className="font-semibold text-gray-900">
                        {item.title}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stats */}
            <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl p-6 border border-emerald-100">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-emerald-600">20</div>
                  <div className="text-sm text-gray-600">Years Old</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-600">5+</div>
                  <div className="text-sm text-gray-600">Projects</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-600">2+</div>
                  <div className="text-sm text-gray-600">Years Learning</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quote */}
        <div className="text-center mt-12 lg:mt-16">
          <blockquote className="text-xl md:text-2xl text-gray-700 font-medium italic max-w-4xl mx-auto">
            "The best way to predict the future is to create it."
          </blockquote>
          <p className="text-gray-500 mt-2">- My coding philosophy</p>
        </div>
      </div>
    </section>
  );
};

export default About;