
import {motion} from "framer-motion";

import './App.css'


function App() {

  return (
    <>
       <motion.div
       className=""
      initial={{ opacity: 0, y: 100 ,  scale:1  }}
      transition={{  duration: 0.5,  }}
      animate={{ opacity: 1, y: -200 , scale:3 , padding:3}}

      whileHover={{boxShadow:"0px 0px 8px rgb(255,255,255)"  ,  }}

    >
      Welcome to Ai App
    </motion.div>
    </>
  )
}

export default App
