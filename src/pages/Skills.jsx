import { motion } from 'framer-motion';
import reactLogo from '../assets/reactjs.svg';
import artificialIntelligenceLogo from '../assets/artificial-intelligence.svg';
import Clogo from '../assets/C.svg';
import cplusplusLogo from '../assets/cplusplus.svg';
import gitLogo from '../assets/git.svg';
import htmlLogo from '../assets/html.svg';
import javaLogo from '../assets/java.svg';
import javascriptLogo from '../assets/javascript.svg';
import machineLearningLogo from '../assets/machine-learning.svg';
import mongodbLogo from '../assets/mongodb.svg';
import nextjsLogo from '../assets/nextjs.svg';
import nodejsLogo from '../assets/nodejs.svg';
import pythonLogo from '../assets/python.svg';
import rustLogo from '../assets/rust.svg';
import springbootLogo from '../assets/springboot.svg';
import typescriptLogo from '../assets/typescript.svg';
import goLogo from '../assets/gologo.png';

const skills = [
  { name: 'Artificial Intelligence', logo: artificialIntelligenceLogo, type: 'Field' },
  { name: 'C', logo: Clogo, type: 'Language' },
  { name: 'C++', logo: cplusplusLogo, type: 'Language' },
  { name: 'Git', logo: gitLogo, type: 'Tool' },
  { name: 'Go', logo: goLogo, type: 'Language' },
  { name: 'HTML', logo: htmlLogo, type: 'Markup' },
  { name: 'Java', logo: javaLogo, type: 'Language' },
  { name: 'JavaScript', logo: javascriptLogo, type: 'Language' },
  { name: 'Machine Learning', logo: machineLearningLogo, type: 'Field' },
  { name: 'MongoDB', logo: mongodbLogo, type: 'Database' },
  { name: 'Next.js', logo: nextjsLogo, type: 'Framework' },
  { name: 'Node.js', logo: nodejsLogo, type: 'Runtime' },
  { name: 'Python', logo: pythonLogo, type: 'Language' },
  { name: 'React', logo: reactLogo, type: 'Library' },
  { name: 'Rust', logo: rustLogo, type: 'Language' },
  { name: 'Spring Boot', logo: springbootLogo, type: 'Framework' },
  { name: 'TypeScript', logo: typescriptLogo, type: 'Language' },
];

const Skills = () => {
  return (
    <div className="px-4 md:px-6">
      <div className="flex items-center mb-8 md:mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-white mr-4 md:mr-8">Skills</h2>
        <div className="flex-grow border-t-2 border-white"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="border border-white"
      >
        <div className="flex items-center justify-between border-b border-white px-3 md:px-4 py-2 text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-400">
          <span>~/nithin/skills</span>
          <span className="hidden sm:inline">ls -la --sort=name</span>
        </div>

        <div className="px-3 md:px-6 py-4 md:py-6">
          <p className="mb-4 md:mb-6 text-xs md:text-sm text-gray-500">
            <span className="text-white">$</span> ls ./skills
            <span className="blink ml-1 text-white">_</span>
          </p>

          <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:gap-x-16">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="group flex items-center gap-3 border-b border-gray-800 px-2 py-2.5 transition-colors duration-200 hover:border-white hover:bg-white md:py-3"
              >
                <span className="w-6 shrink-0 text-[10px] text-gray-500 transition-colors duration-200 group-hover:text-black md:text-xs">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <img
                  src={skill.logo}
                  alt={`${skill.name} logo`}
                  className="h-5 w-5 shrink-0 filter brightness-0 invert transition-all duration-200 group-hover:brightness-0 group-hover:invert-0 md:h-6 md:w-6"
                />
                <span className="text-xs text-white transition-colors duration-200 group-hover:text-black md:text-sm">
                  {skill.name}
                </span>
                <span className="flex-grow border-b border-dotted border-gray-700 transition-colors duration-200 group-hover:border-gray-400"></span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-gray-500 transition-colors duration-200 group-hover:text-black md:text-[10px]">
                  {skill.type}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white px-3 md:px-4 py-2 text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-400">
          <span>{skills.length} entries</span>
          <span>mono / no color</span>
        </div>
      </motion.div>
    </div>
  );
};

export default Skills;
