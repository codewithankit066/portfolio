"use client";

import { motion, useScroll } from "motion/react";

export default function Progress() {

const { scrollYProgress } = useScroll();

return(

<motion.div

style={{

scaleX:scrollYProgress,

transformOrigin:"left"

}}

className="fixed left-0 top-0 z-[99999] h-[3px] bg-[#D72638] w-full"

/>

)

}