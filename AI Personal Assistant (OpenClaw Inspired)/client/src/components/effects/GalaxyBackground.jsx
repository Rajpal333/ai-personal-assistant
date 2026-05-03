// import React from "react"
// import Particles from "react-tsparticles"
// import { loadFull } from "tsparticles"

// const GalaxyBackground = () => {

// const particlesInit = async (main) => {

// await loadFull(main)

// }

// return (

// <div className="fixed inset-0 -z-10">

// <Particles

// id="tsparticles"

// init={particlesInit}

// options={{

// background:{
// color:"#050510"
// },

// fpsLimit:60,

// particles:{

// number:{
// value:80
// },

// color:{
// value:"#7c3aed"
// },

// links:{
// enable:true,
// color:"#7c3aed",
// distance:150,
// opacity:0.4
// },

// move:{
// enable:true,
// speed:1
// },

// size:{
// value:2
// }

// },

// interactivity:{

// events:{
// onHover:{
// enable:true,
// mode:"repulse"
// }
// },

// modes:{
// repulse:{
// distance:100
// }
// }

// }

// }}

// />

// </div>

// )

// }

// export default GalaxyBackground

// import { useCallback } from "react"
// import Particles from "@tsparticles/react"
// import { loadSlim } from "@tsparticles/slim"

// export default function GalaxyBackground(){

// const particlesInit = useCallback(async(engine)=>{
// await loadSlim(engine)
// },[])

// return(

// <div className="fixed inset-0 -z-10">

// <Particles
// id="tsparticles"
// init={particlesInit}

// options={{

// background:{
// color:"#020617"
// },

// fpsLimit:60,

// particles:{

// number:{
// value:120
// },

// color:{
// value:"#6366f1"
// },

// shape:{
// type:"circle"
// },

// opacity:{
// value:0.6
// },

// size:{
// value:{min:1,max:3}
// },

// move:{
// enable:true,
// speed:0.6
// },

// links:{
// enable:true,
// distance:150,
// color:"#6366f1",
// opacity:0.3
// }

// }

// }}

//  />

// </div>

// )

// }





import React from "react"

import ParticlesBackground from "./Particles"
import GlowEffect from "./GlowEffect"

const GalaxyBackground = () => {

return (

<div className="fixed inset-0 -z-50 bg-[#020617]">

{/* AI PARTICLES */}

<ParticlesBackground />

{/* AI GLOW */}

<GlowEffect />

</div>

)

}

export default GalaxyBackground