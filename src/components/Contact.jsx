import { motion } from 'framer-motion';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative group"
      >
        
        <div className="absolute -inset-1 bg-linear-to-r from-red-600 to-red-900 rounded-4xl blur opacity-20"></div>
        
        <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 p-10 md:p-16 rounded-4xl">
          <div className="max-w-xl mx-auto text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Let's work together</h2>
            <p className="text-zinc-400">Have a project in mind or just want to say hi? My inbox is always open.</p>
          </div>

          <form action="https://formspree.io/f/xdavpvev" method="POST" className="flex flex-col gap-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input 
                type="text" name="name" placeholder="Name" required
                className="w-full p-4 bg-zinc-950/50 border border-zinc-700 rounded-2xl text-white outline-none focus:border-red-500 transition-all focus:ring-1 focus:ring-red-500"
              />
              <input 
                type="email" name="email" placeholder="Email" required
                className="w-full p-4 bg-zinc-950/50 border border-zinc-700 rounded-2xl text-white outline-none focus:border-red-500 transition-all focus:ring-1 focus:ring-red-500"
              />
            </div>
            <textarea 
              name="message" placeholder="Project details" rows="5" required
              className="w-full p-4 bg-zinc-950/50 border border-zinc-700 rounded-2xl text-white outline-none focus:border-red-500 transition-all focus:ring-1 focus:ring-red-500"
            />
            <button 
              type="submit"
              className="w-full py-4 bg-white text-zinc-950 font-bold rounded-2xl hover:bg-red-500 hover:text-white transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
};