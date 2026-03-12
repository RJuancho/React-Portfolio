import { motion } from 'framer-motion';

function Projects() {
  return (
    <motion.div 
      className="projects"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h1>My Projects</h1>
      <div className="projects-grid">
        <div className="project-card">
          <h3>Project 1</h3>
          <p>Description of project 1</p>
        </div>
      </div>
    </motion.div>
  );
}

export default Projects;
