import { motion } from 'framer-motion';
import { FiCode, FiCpu, FiGlobe, FiTerminal, FiLayers, FiGitBranch } from 'react-icons/fi';

export const About = () => {
  const skills = [
    { name: "Frontend", icon: <FiLayers />, color: "text-blue-400" },
    { name: "React", icon: <FiCode />, color: "text-cyan-400" },
    { name: "JavaScript", icon: <FiTerminal />, color: "text-yellow-400" },
    { name: "Tailwind", icon: <FiGlobe />, color: "text-teal-400" },
    { name: "Architecture", icon: <FiCpu />, color: "text-red-400" },
    { name: "Git Workflow", icon: <FiGitBranch />, color: "text-orange-400" },
  ];

  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8 items-center">
        
        {/* Текстовий блок */}
        <div className="md:col-span-1">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-12 h-1 bg-red-500 rounded-full mb-6"></div>
          <p className="text-zinc-400 leading-relaxed">
            I'm a 14-year-old developer obsessed with clean code and modern interfaces. 
            Focused on building adaptive, high-performance web applications that look great on any device.
          </p>
        </div>

        {/* Скіли - сітка */}
        <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {skills.map((skill, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl backdrop-blur-md hover:border-zinc-700 transition-all group"
            >
              <div className={`text-2xl mb-4 ${skill.color} group-hover:scale-110 transition-transform`}>
                {skill.icon}
              </div>
              <h3 className="font-bold text-white">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};