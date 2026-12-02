import { motion } from 'framer-motion';
import LeadForm from './LeadForm';

const Hero = () => {
    return (
        <div id="home" className="relative w-full min-h-[100vh] overflow-hidden">
            <motion.img
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                src="/images/Klemeru 5/hero-semi-d.webp"
                alt="Klemeru 5 Single-Storey Cluster Semi-D with rooftop solar panels"
                className="absolute inset-0 w-full h-full object-cover object-[center_top] md:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/50 to-secondary/20"></div>
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-secondary/70 to-transparent"></div>
            <p className="absolute bottom-2 left-3 z-10 text-[0.6rem] text-white/60">Artist's impression.</p>

            <div className="relative min-h-[100vh] flex flex-col justify-end items-center px-4 sm:px-6 pt-36 pb-10 md:pt-40 md:pb-16">
                <div className="w-full max-w-2xl text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-2xl md:text-4xl font-display font-bold text-white mb-2 leading-[1.1]"
                    >
                        Ipoh New Project — <span className="drop-shadow-lg">Klemeru</span>
                    </motion.h1>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-[#F5D78E] mb-3 font-display font-bold text-xl md:text-3xl [text-shadow:0_2px_8px_rgba(0,0,0,0.8)]"
                    >
                        Klemeru 5 · Now Launching
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="inline-block bg-black/50 backdrop-blur-sm border border-[#F5D78E]/40 rounded-full px-5 py-2 mb-6 text-white text-sm md:text-base font-semibold drop-shadow-lg"
                    >
                        Own a new home from <span className="text-[#F5D78E] font-display font-bold text-lg md:text-xl">RM 1,588</span>/month
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="max-w-md mx-auto"
                    >
                        <LeadForm />
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
