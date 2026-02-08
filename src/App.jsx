
import { motion as motions, scale } from "framer-motion";

import './App.css'
import Navbar from "./components/Navbar";
import Welcome from "./components/Welcome";


function App() {


  const FaderVeriants = {

    hidden: { opacity: 0, },


    visible: {

      opacity: 1, color: "white",

      transition: { duration: 2, delay: 0.8 }

    }


  }



  return (
    <>

      <Welcome />

      <Navbar />

      <motions.div


        className="w-full text-6xl text-center p-3  bg-red-800  "
        initial={{ opacity: 0, }}
        transition={{ duration: 2, delay: 0.8 }}
        animate={{ opacity: 1, color: "white" }}



      // whileHover={{boxShadow:"0px 0px 8px rgb(255,255,255)"  ,  }}

      >
        Bookama
      </motions.div>



      <motions.div
        className="w-full text-2xl text-left  "
        variants={FaderVeriants}
        initial="hidden"
        // transition used in show
        animate="visible"

      // whileHover={{boxShadow:"0px 0px 8px rgb(255,255,255)"  ,  }}

      >
        Welcome to Ai App
      </motions.div>









      <div className="flex flex-col w-[20%] justify-center    text-3xl ">


        <div className="w-30% text-black bg-white px-20 ">

          <motions.li
            className="s"
            whileHover={{ color: "green", x: 30, duration: 0.2, originX: 0, }}
          >
            home
          </motions.li>



          <motions.li
            whileHover={{ color: "green", x: 50, duration: 0.2 }}
          >
            home
          </motions.li>


        </div>


      </div>
    </>
  )
}

export default App
