import React, { useState } from 'react'
import { motion, spring } from "framer-motion";
import { Link } from 'react-router-dom';
import { AnimatePresence } from "framer-motion";
import logo from '../assets/dollar.png'

const Navbar = () => {


    const [navphone, setNavPhone] = useState(true)

    return (

        <>
            < AnimatePresence>


                {navphone && (




                    <motion.div
                        className=' m-1 md:m-3 md:fixed border-1 top-0 md:bottom-0 w-full md:w-[28.5%] rounded-md text-white   flex flex-row  text-center gap-8 bg-blue-600 justify-around content-center items-center '
                        initial={{ y: "-100vw" }}
                        transition={{ duration: 1, }}
                        animate={{ y: 0 }}
                        exit={{ y: "-100vw", duration: 0.5 }}
                    >




                        {/* Childrens */}


                        <motion.img
                            className="fixed top-0 right-0 left-0 w-[100px] md:w-[200px] "
                            drag
                            dragConstraints={{ top: 0, bottom: 0, right: 0, left: 0 }}
                            dragElastic={0.8}
                            src={logo} alt="" />


                        {/* div li */}



                        <motion.div
                            className='text-sm md:text-2xl flex flex-col gap-y-3 text-white,  '
                            initial={{ x: "-100vw" }}
                            transition={{ duration: 1.8, delay: 1.5 }}
                            animate={{ x: 0, }}

                        >








                            <motion.button
                                className='p-3 rounded-md  '
                                whileHover={{ x: 20, duration: 0.2, originX: 0, textShadow: "5px 0px 8px rgb(255,255,255)", boxShadow: "0px 0px 18px rgb(255,255,255)" }}>
                                <Link to="/about">about
                                </Link>
                            </motion.button>





                            <motion.button
                                className='p-3 rounded-md  '
                                whileHover={{ x: 20, duration: 0.2, originX: 0, textShadow: "5px 0px 8px rgb(255,255,255)", boxShadow: "0px 0px 18px rgb(255,255,255)" }}>
                                <Link to="/products">Products
                                </Link>
                            </motion.button>



                            <motion.button
                                className='p-3 rounded-md  '
                                whileHover={{ x: 20, duration: 0.2, originX: 0, boxShadow: "0px 0px 18px rgb(255,255,255)" }}
                            >Modal </motion.button>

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
                            onClick={() => setNavPhone(!navphone)}
                        >
                            0
                        </motion.div>

                        {/* end Childrens */}







                    </motion.div>
                )}

            </AnimatePresence>

        </>
    )
}

export default Navbar
