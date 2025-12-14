import React from 'react';
import { ExternalLink, Github, ShoppingCart, Home, User, TrendingUp } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Sneaker Store",
      description: "Full-featured ecommerce platform for selling sneakers with user authentication, shopping cart, and order management.",
      technologies: ["Java Servlets", "JSP", "MySQL", "HTML/CSS"],
      icon: ShoppingCart,
      gradient: "from-blue-500 to-purple-600",
      category: "Full Stack Web App",
      code: "https://github.com/Prabesh-7/Sneaker-Ecommerce"
      
    },
    {
      id: 2,
      title: "House Price Predictor",
      description: "Machine learning model that predicts house prices based on various features using data analysis and predictive algorithms.",
      technologies: ["Python", "NumPy", "Pandas", "Scikit-learn"],
      icon: TrendingUp,
      gradient: "from-green-500 to-teal-600",
      category: "Machine Learning"
    },
    {
      id: 3,
      title: "Personal Portfolio",
      description: "Modern, responsive portfolio website showcasing my skills, projects, and experience with clean design and smooth animations.",
      technologies: ["React", "Tailwind CSS", "JavaScript"],
      icon: User,
      gradient: "from-purple-500 to-pink-600",
      category: "Frontend Web App"
    },
    {
      id: 4,
      title: "React Ecommerce",
      description: "Modern ecommerce application built with React featuring state management, responsive design, and interactive user interface.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Zustand"],
      icon: ShoppingCart,
      gradient: "from-emerald-500 to-blue-600",
      category: "Frontend Web App"
    },

  ];

  return (
    <section id="projects" className="py-16 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            My <span className="text-emerald-600">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Here are some of the projects I've worked on, showcasing different technologies and problem-solving approaches
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => {
            const IconComponent = project.icon;
            return (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-emerald-200 group overflow-hidden"
              >
                {/* Project Header */}
                <div className={`h-32 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white bg-opacity-20 text-white text-xs font-medium rounded-full backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <div className="p-3 bg-white bg-opacity-20 rounded-lg backdrop-blur-sm">
                      <IconComponent size={24} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors duration-200">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-md hover:bg-emerald-50 hover:text-emerald-700 transition-colors duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Actions */}
                  <div className="flex gap-3">
                    <button className="flex items-center justify-center px-4 py-2 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition-colors duration-200 text-sm group/btn">
                      <ExternalLink size={16} className="mr-2 group-hover/btn:translate-x-1 transition-transform duration-200" />
                      Live Demo
                    </button>
                    <button className="flex items-center justify-center px-4 py-2 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:border-emerald-600 hover:text-emerald-600 transition-colors duration-200 text-sm">
                      <Github size={16} className="mr-2" />
                      Code
                    </button>
       

                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <div className="text-center mt-12">
          <p className="text-gray-600 text-lg">
            More projects coming soon! Follow my journey on{' '}
            <a 
              href="https://github.com/Prabesh-7" 
              className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Projects;