import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from "framer-motion";


const backDropVarients={
        hidden:{opacity:0} ,
        visible:{opacity:1, 
            transition:{duration:1}
        }
    }


const Modal = () => {
    const [showModal,setShowModal]=useState(false) //its better to use in global cp and used with props

    useEffect(()=>{
        setTimeout(() => {
            setShowModal(true)
        }, 2000);
    },[setShowModal])

  return (
   < AnimatePresence>
   
   {showModal &&(
    <motion.div className='fixed top-0 left-0 w-full h-full bg-black z-1' 
    variants={backDropVarients}
    initial="hidden"
    animate="visible"
    exit="hidden"
    >
        
        <div onClick={()=>{setShowModal(false)}} className='w-[50%] m-auto text-center my-20 p-20 text-3xl  bg-white h-[350px] text-black rounded-md '>modal is disapperad </div>
        
    </motion.div>
   )}
   
   </AnimatePresence>
  )
}

export default Modal
