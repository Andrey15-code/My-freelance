import { motion } from 'framer-motion';

// Масив проєктів тепер тут, всередині файлу
const projects = [
  {
    title: "Shop.co E-commerce",
    desc: "A fully responsive e-commerce landing page with product filtering, cart system, and modern UI transitions.",
    link: "#"
  },
  {
    title: "Web Studio",
    desc: "A professional business website featuring adaptive layout, complex component architecture, and SCSS styling.",
    link: "#"
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-16">Selected Projects</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="group relative p-8 rounded-4xl bg-zinc-900/40 border border-zinc-800 backdrop-blur-md transition-all hover:bg-zinc-900/60"
          >
            {/* Декоративний ефект при наведенні */}
            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-16 h-16 bg-red-500/20 blur-2xl rounded-full"></div>
            </div>

            <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-red-400 transition-colors">
              {proj.title}
            </h3>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              {proj.desc}
            </p>
            
            <div className="flex items-center gap-4">
              <a href={proj.link} className="inline-flex items-center gap-2 text-sm font-bold hover:text-red-500 transition-all">
                View Project <span>→</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};