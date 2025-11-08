import {motion} from "framer-motion"

const Background = () => {
  return (
    <motion.div className="absolute inset-0 z-0">
        <motion.div className="absolute h-80 w-80 animate-pulse blur-3xl top-100 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full right-1/8"/>
        <motion.div className="absolute h-80 w-80 animate-pulse blur-3xl bg-gradient-to-r top-10 left-1/8 from-blue-500 to-purple-500 rounded-full"/>
    </motion.div>
  )
}

export default Background
