export const Hero = () => {
  return (
    <section id="main" className="h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-12">
        
        {/* ЛІВА ЧАСТИНА: Текст */}
        <div className="flex-1 space-y-6">
          <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter">
            Andrii <br /> <span className="text-red-500">Tkachenko</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-lg">
            Frontend developer focused on React & Tailwind. I build clean, 
            performant and adaptive web experiences.
          </p>
        </div>

        {/* ПРАВА ЧАСТИНА: Живий статус */}
        <div className="flex-1 w-full">
          <div className="relative group">
            {/* Ефект світіння за карткою */}
            <div className="absolute -inset-1 bg-linear-to-r from-red-600 to-red-900 rounded-3xl blur opacity-25 group-hover:opacity-50 transition"></div>
            
            <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 p-8 rounded-3xl">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Currently working on
              </h3>
              <p className="text-zinc-300 font-mono text-sm border-l border-red-500 pl-4 py-2">
                // Portfolio v2.0 <br />
                // Advanced React Patterns <br />
                // Mastering Framer Motion
              </p>
              <div className="mt-6 pt-6 border-t border-zinc-800 flex justify-between text-zinc-500 text-xs uppercase tracking-widest">
                <span>Kharkiv, UA</span>
                <span>UTC+3</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};