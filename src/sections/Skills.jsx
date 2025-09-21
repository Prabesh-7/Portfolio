import React from 'react';
import { Code, Layers, Database, GitBranch } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: "Programming Languages",
      skills: ["Java", "Python", "JavaScript"]
    },
    {
      icon: Layers,
      title: "Frameworks & Libraries",
      skills: ["React", "Tailwind CSS", "Fast API", "SpringBoot", "Zustand", "React Hook Form"]
    },
    {
      icon: Database,
      title: "Databases",
      skills: ["MySQL", "PostgreSQL"]
    },
    {
      icon: GitBranch,
      title: "Version Control",
      skills: ["Git", "GitHub"]
    }
  ];

  return (
    <section id="skills" className="py-16 lg:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            My <span className="text-emerald-600">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Here are the technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-emerald-200 group"
              >
                {/* Category Header */}
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-emerald-100 rounded-lg group-hover:bg-emerald-200 transition-colors duration-300 mr-4">
                    <IconComponent size={24} className="text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-emerald-50 transition-colors duration-200 group/skill"
                    >
                      <span className="font-medium text-gray-800 group-hover/skill:text-emerald-700">
                        {skill}
                      </span>
                      <div className="w-2 h-2 bg-emerald-500 rounded-full opacity-60 group-hover/skill:opacity-100 transition-opacity duration-200"></div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
};

export default Skills;