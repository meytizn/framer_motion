import React from 'react'
import { motion, spring } from "framer-motion";
const Navbar = () => {



    return (

        <>
            <motion.div
                className='w-full text-white md:w-[20vw] h-[300px] flex flex-row  text-center gap-8 bg-blue-600 justify-around content-center items-center h-[60px]'
                initial={{ y: "-100vw" }}
                transition={{ duration: 1, delay:1.5 }}
                animate={{ y: 0 }}
            >




                {/* Childrens */}



                {/* div li */}

                <motion.div
                    className='text-1xl flex flex-col gap-y-3 text-white,  '
                    initial={{ x: "-100vw" }}
                    transition={{ duration: 1.8, delay: 1.5 }}
                    animate={{ x: 0, }}

                >


                    <motion.button
                        className='p-3 rounded-md  '
                        whileHover={{ x: 20, duration: 0.2, originX: 0,textShadow:"5px 0px 8px rgb(255,255,255)", boxShadow: "0px 0px 18px rgb(255,255,255)" }}
                        
                    >Hello Nav Framer Motion</motion.button>

                    <motion.button
                        className='p-3 rounded-md  '
                        whileHover={{ x: 20, duration: 0.2, originX: 0, boxShadow: "0px 0px 18px rgb(255,255,255)" }}
                    >Hello Nav Framer Motion</motion.button>

                    <motion.button
                        className='p-3 rounded-md '
                        whileHover={{ x: 20, duration: 0.2, originX: 0, boxShadow: "0px 0px 18px rgb(255,255,255)" }}
                    >Hello Nav Framer Motion</motion.button>



                </motion.div>



                {/*end  div li */}







                <motion.div
                    className='text-2xl , md:hidden '
                    initial={{ opacity: 0 }}
                    transition={{ duration: 3.5, delay: 0.9 }}
                    animate={{ opacity: 1 }}
                >
                    0
                </motion.div>

                {/* end Childrens */}







            </motion.div>

        </>
    )
}

export default Navbar
