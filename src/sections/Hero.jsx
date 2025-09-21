import React from 'react';
import { Github, Linkedin, Mail, Download, ArrowRight } from 'lucide-react';

const Hero = () => {
  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/Prabesh-7', icon: Github },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/prabesh-poudel-64268a356', icon: Linkedin },
    { name: 'Email', href: 'mailto:prabesh7711@gmail.com', icon: Mail }
  ];

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white px-4 sm:px-6 lg:px-8 pt-16 mb-32">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-6">
            
            {/* Greeting */}
            <div className="space-y-2">
              <p className="text-emerald-600 font-medium text-lg">
              Hello there 👋
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                I&apos;m <span className="text-emerald-600">&lt;Prabesh/&gt;</span>
              </h1>
              <h2 className="text-xl md:text-2xl text-gray-600 font-medium">
                Aspiring Software Engineer and AI enthusiast
              </h2>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
              A passionate  student from Nepal who loves exploring tech. Currently exploring React,Tailwind Css, Fast Api, Java and Ai 
              and building projects to solve the real world problems.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition-colors duration-200 group"
              >
                View My Work
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <a
                href="/resume.pdf"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-emerald-600 text-emerald-600 font-medium rounded-lg hover:bg-emerald-600 hover:text-white transition-colors duration-200"
              >
                <Download size={18} className="mr-2" />
                Download CV
              </a>
            </div>

            {/* Social Links */}
            <div className="flex justify-center lg:justify-start space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="p-3 bg-white border border-gray-200 rounded-lg text-gray-600 hover:text-emerald-600 hover:border-emerald-300 hover:shadow-md transition-all duration-200"
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className="relative flex justify-center lg:justify-end">
            
            {/* Main Image Container */}
            <div className="relative z-10">
              
              {/* Profile Image */}
              <div className="w-64 h-64 sm:w-80 sm:h-80 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-3xl flex items-center justify-center shadow-2xl">
                <div className="w-56 h-56 sm:w-72 sm:h-72 bg-white rounded-2xl flex items-center justify-center">
                  <div className="text-4xl sm:text-6xl" role="img" aria-label="Developer emoji">
                    👨‍💻
                  </div>
                </div>
              </div>

              {/* Floating Code Block */}
              <div className="absolute -top-4 -left-4 bg-gray-900 text-green-400 p-3 sm:p-4 rounded-lg shadow-lg text-xs sm:text-sm font-mono hidden lg:block z-20">
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="text-xs">
                  <div className="text-blue-400">const</div>
                  <div className="text-white"> developer = &#123;</div>
                  <div className="pl-4 text-yellow-300">name: &quot;Prabesh&quot;,</div>
                  <div className="pl-4 text-yellow-300">skills: [&quot;React&quot;,&quot;Tailwind Css&quot;, &quot;JS&quot;, &quot;Java&quot;, &quot;Python&quot;, &quot;Fast Api&quot;]</div>
                  <div className="text-white">&#125;</div>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-4 -right-4 bg-white p-3 sm:p-4 rounded-lg shadow-lg border hidden lg:block z-20">
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">5+</div>
                  <div className="text-sm text-gray-600">Projects</div>
                </div>
              </div>
            </div>

            {/* Background Decorations */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-emerald-200 rounded-full opacity-20 blur-xl"></div>
              <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-blue-200 rounded-full opacity-20 blur-xl"></div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        {/* <div className="text-center mt-12">
          <div className="inline-flex flex-col items-center text-gray-400">
            <span className="text-sm mb-2">Scroll to explore</span>
            <div className="w-px h-8 bg-gray-300"></div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Hero;