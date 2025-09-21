// import '../App.css'

// import React from 'react';
// import { Github, Linkedin, Mail } from 'lucide-react';

// const Footer = () => {
//   const socialLinks = [
//     { name: 'GitHub', href: 'https://github.com/Prabesh-7', icon: Github },
//     { name: 'LinkedIn', href: 'https://www.linkedin.com/in/prabesh-poudel-64268a356/', icon: Linkedin },
//     { name: 'Email', href: 'prabesh7711@gmail.com', icon: Mail }
//   ];

//   const quickLinks = [
//     { name: 'Home', href: '#home' },
//     { name: 'About', href: '#about' },
//     { name: 'Projects', href: '#projects' },
//     { name: 'Contact', href: '#contact' }
//   ];

//   return (
//     <footer className="fixed bottom-0 w-full bg-gray-900 text-gray-300">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
//         {/* Main Footer Content */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
//           {/* Brand Section */}
//           <div className="space-y-4">
//             <h3 className="text-xl font-bold text-white">
//               <span className="text-emerald-400">&lt;Prabesh/&gt;</span>
//             </h3>
//             <p className="text-gray-400 text-sm leading-relaxed">
//               A passionate developer from Nepal, building digital solutions 
//               and exploring new technologies. Always learning, always growing.
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div className="space-y-4">
//             <h4 className="text-lg font-semibold text-white">Quick Links</h4>
//             <div className="grid grid-cols-2 gap-2">
//               {quickLinks.map((link) => (
//                 <a
//                   key={link.name}
//                   href={link.href}
//                   className="text-gray-400 hover:text-emerald-400 text-sm transition-colors duration-200"
//                 >
//                   {link.name}
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Social Links */}
//           <div className="space-y-4">
//             <h4 className="text-lg font-semibold text-white">Connect</h4>
//             <div className="flex space-x-4">
//               {socialLinks.map((social) => {
//                 const Icon = social.icon;
//                 return (
//                   <a
//                     key={social.name}
//                     href={social.href}
//                     className="p-2 bg-gray-800 rounded-lg text-gray-400 hover:text-emerald-400 hover:bg-gray-700 transition-all duration-200"
//                     aria-label={social.name}
//                   >
//                     <Icon size={18} />
//                   </a>
//                 );
//               })}
//             </div>
//             <p className="text-gray-400 text-sm">
//               Let's build something amazing together!
//             </p>
//           </div>
//         </div>

//         {/* Bottom Section */}
//         <div className="border-t border-gray-800 mt-8 pt-6">
//           <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
//             <p className="text-gray-400 text-sm">
//               © 2024 Prabesh. All rights reserved.
//             </p>
           
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import '../App.css'
import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/Prabesh-7', icon: Github },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/prabesh-poudel-64268a356', icon: Linkedin },
    { name: 'Email', href: 'mailto:prabesh7711@gmail.com', icon: Mail }
  ];

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Brand Section */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white">
              <span className="text-emerald-400">&lt;Prabesh/&gt;</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              A passionate developer from Nepal, building digital solutions 
              and exploring new technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-base font-semibold text-white">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-emerald-400 text-sm transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <h4 className="text-base font-semibold text-white">Connect</h4>
            <div className="flex space-x-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="p-2 bg-gray-800 rounded-lg text-gray-400 hover:text-emerald-400 hover:bg-gray-700 transition-all duration-200"
                    aria-label={social.name}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
            <p className="text-gray-400 text-sm">
              Let&apos;s build something amazing together!
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-6 pt-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 Prabesh. All rights reserved.
            </p>
      
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;