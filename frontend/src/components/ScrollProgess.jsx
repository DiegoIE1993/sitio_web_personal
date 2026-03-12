import { useEffect, useState } from "react";
import "./ScrollProgress.css"

function ScrollProgress() {
    const [scroll, setScroll] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight =
                document.documentElement.scrollHeight - window.innerHeight
                const progress = (window.scrollY / totalHeight) * 100
        setScroll(progress)
        }

        window.addEventListener("scroll. handlescroll")
        return ()=> window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <div className="scroll-progress">
            <div
                className="scroll-progress-bar"
                style={{widt: `${scroll}%`}}
            />
        </div>
    )
}

export default ScrollProgress

