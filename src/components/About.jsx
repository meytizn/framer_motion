import React from "react";
import { motion } from "framer-motion";
import Modal from "./Modal";

const About = () => {
  const containerVariants = {
    hidden: {
     x:"-100vw"
    },
    visible: {
      x:0 ,
      transition: {
        delay: 0.2,
        duration: 0.3,
        
      },
    },
    exit: {
      x: "100vw",
      opacity: 0,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <>
   
   <Modal/>
   
   
    <div
    className="absolute md:fixed h-full md:h-full w-full z-0 md:w-[70%] md:top-0 md:right-0  flex flex-col justify-center content-center  text-3xl text-center p-3  bg-blue-600  overflow-x-hidden">

    <motion.div
    
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      
    >
      Hi im about page
    </motion.div>


    </div>
</>  );
};

export default About;
