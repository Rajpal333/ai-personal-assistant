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