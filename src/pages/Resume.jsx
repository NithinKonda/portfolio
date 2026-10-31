const Resume = () => {
  return (
    <section className="px-4 md:px-6">
      <div className="flex items-center mb-8 md:mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-white mr-4 md:mr-8">Resume</h2>
        <div className="flex-grow border-t-2 border-white"></div>
      </div>
      <p className="text-base md:text-lg mb-6 text-white">
        Find my resume here.
      </p>
      <a
        href="https://drive.google.com/uc?export=download&id=1LXs9998TywjpqslRnBFGEfzi9PPSo0QO"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block border border-white bg-white text-black py-2 px-4 md:px-6 font-bold hover:bg-black hover:text-white transition-colors duration-300 text-sm md:text-base"
      >
        Download Resume
      </a>
    </section>
  );
};

export default Resume;
