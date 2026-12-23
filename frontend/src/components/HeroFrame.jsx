import {motion, useMotionValue, useSpring, useTransform} from "framer-motion";

export const HeroFrame = ({progress}) => {
    const rx = useSpring(useMotionValue(0), {stiffness: 120, damping: 18});
    const ry = useSpring(useMotionValue(0), {stiffness: 120, damping: 18});
    const y = useTransform(progress, [0, 1], [0, 90]);

    const onMove = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 12);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
    };
    const onLeave = () => {
        rx.set(0);
        ry.set(0);
    };

    return (
        <motion.div className="hero-frame-wrap" style={{y}} onMouseMove={onMove} onMouseLeave={onLeave}
                    initial={{opacity: 0, scale: 0.96}} animate={{opacity: 1, scale: 1}}
                    transition={{duration: 1.4, delay: 0.5, ease: [0.22, 1, 0.36, 1]}}>
            <motion.figure className="hero-frame" style={{rotateX: rx, rotateY: ry}} data-testid="hero-photo-frame">
                <div className="frame-inner arch aspect-[4/5] relative overflow-hidden">
                    <img
                        src={`${process.env.PUBLIC_URL}/couples-photo-hero-section.jpg`}
                        alt="Fred and Jamie"
                        className="absolute inset-0 w-full h-full object-cover rounded-[999px_999px_4px_4px]"
                    />
                </div>
                <figcaption className="hero-frame-cap">Frontispiece</figcaption>
            </motion.figure>
            <div className="hero-frame-shadow" aria-hidden="true"/>
        </motion.div>
    );
};

