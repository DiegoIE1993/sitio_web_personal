import Particles from "react-tsparticles"
import {loadFull} from "react-tsparticles"
import "./ParticlesBackground.css"

function ParticiclesBackground(){
    const particlesInit = async (main) => {
        await loadFull(main)
    }

    return (
        <div>
            <particles
                init={particlesInit}
                options={{
                    background: {color: "transparent"},
                    particles: {
                        number: {value:60 },
                        color: { value: "#00bfff"},
                        size: { value: 2},
                        move: { enable: true, speed: 1},
                        links : {
                            enable: true,
                            color: "#00bfff",
                            opacity: 0.2
                        }
                    }
                }}
            />
        </div>
    )
}
export default ParticiclesBackground