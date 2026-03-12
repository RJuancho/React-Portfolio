// filepath: src/pages/Home.jsx
import { motion } from 'framer-motion';

function Home() {
  return (
    <motion.div 
      className="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h1>Welcome to My Portfolio</h1>
      <p>I'm a Web Developer</p>
    </motion.div>
  );
}

export default Home;