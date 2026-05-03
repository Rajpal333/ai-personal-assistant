// import React from "react"
// import Particles from "@tsparticles/react"
// import { loadSlim } from "@tsparticles/slim"

// const ParticlesBackground = () => {

// const particlesInit = async (engine) => {
// await loadSlim(engine)
// }

// return (

// <div className="fixed inset-0 -z-10">

// <Particles

// id="particles"

// init={particlesInit}

// options={{

// fpsLimit:60,

// particles:{

// number:{ value:60 },

// color:{ value:"#6366f1" },

// opacity:{ value:0.4 },

// size:{ value:{min:1,max:4} },

// move:{
// enable:true,
// speed:0.6
// }

// }

// }}

// />

// </div>

// )

// }

// export default ParticlesBackground




import React, { useCallback } from "react"
import Particles from "@tsparticles/react"
import { loadSlim } from "@tsparticles/slim"

const ParticlesBackground = () => {

const particlesInit = useCallback(async (engine) => {

await loadSlim(engine)

}, [])

return (

<div className="fixed inset-0 -z-10">

<Particles

id="ai-particles"

init={particlesInit}

options={{

fpsLimit: 60,

particles: {

number: {
value: 90
},

color: {
value: ["#6366f1", "#8b5cf6", "#22d3ee"]
},

shape: {
type: "circle"
},

opacity: {
value: 0.5
},

size: {
value: { min: 1, max: 3 }
},

move: {
enable: true,
speed: 0.7,
direction: "none",
outModes: {
default: "bounce"
}
},

links: {
enable: true,
distance: 140,
color: "#6366f1",
opacity: 0.3,
width: 1
}

},

detectRetina: true

}}

 />

</div>

)

}

export default ParticlesBackground