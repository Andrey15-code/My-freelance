export const Footer = () => {
  return (
    <footer className="py-12 px-6">
      <div className="max-w-4xl mx-auto border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-zinc-500 text-sm">© 2026 Andrii Tkachenko. All rights reserved.</p>
        <div className="flex gap-8 text-zinc-400">
          <a href="https://github.com/tkachenko-andrii" target="_blank" rel="noreferrer" className="hover:text-red-500 transition-colors">GitHub</a>
          <a href="https://t.me/your_telegram" target="_blank" rel="noreferrer" className="hover:text-red-500 transition-colors">Telegram</a>
          <a href="mailto:tkachenko.andrii@example.com" className="hover:text-red-500 transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
};