const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 md:mt-20 border-t-2 border-white py-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-500">
      <span>© {year} Nithin Konda</span>
      <div className="flex items-center gap-4 md:gap-6">
        <a
          href="https://github.com/NithinKonda"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          GitHub
        </a>
        <span className="hidden md:inline">React / Vite / Tailwind</span>
        <a href="#home" className="normal-case tracking-normal hover:text-white transition-colors">
          cd ~
        </a>
      </div>
    </footer>
  );
};

export default Footer;
