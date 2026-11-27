import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const packageItems = [
    'Wet kitchen cabinets',
    'Dry kitchen cabinets',
    'Master bedroom built-in wardrobe',
    'Third bedroom built-in wardrobe',
];

const SemiFurnished = () => {
    return (
        <>
            <section className="relative w-full aspect-video md:aspect-auto md:h-[100vh] bg-secondary text-center overflow-hidden">
                <motion.img
                    initial={{ scale: 1.1 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    viewport={{ once: true }}
                    src="/images/Klemeru 5/interior-living.webp"
                    alt="Klemeru 5 Semi-D living room with high ceiling"
                    className="w-full h-full object-cover object-center block"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/20 to-transparent" />

                <div className="absolute inset-0 flex items-center md:items-start justify-end p-2 sm:p-4 md:pt-16 md:px-24">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="max-w-[60%] sm:max-w-sm md:max-w-md text-right drop-shadow-md"
                    >
                        <h2 className="font-display font-bold text-sm sm:text-base md:text-3xl text-white mb-1 md:mb-4 leading-tight drop-shadow-lg">
                            Limited Time Offer
                        </h2>
                        <p className="text-white font-medium text-[0.55rem] sm:text-[0.65rem] md:text-sm leading-snug drop-shadow-md tracking-tight">
                            Reward your vision. Book your unit now to unlock a:<br />
                            <span className="text-white font-bold italic text-[0.65rem] sm:text-sm md:text-lg drop-shadow-md text-premium-sage">Complimentary Semi-Furnished Package*</span>
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Semi-Furnished Package Details */}
            <section className="px-6 py-16 bg-white overflow-hidden">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">What's Included</span>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary leading-tight">
                            Your <span className="text-primary">Semi-Furnished Package</span>
                        </h2>
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: 80 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="h-1 bg-primary mx-auto mt-6 rounded-full"
                        />
                        <p className="text-secondary/70 mt-6 max-w-2xl mx-auto leading-relaxed">
                            Built-in wardrobes and cabinets come with your home, so you settle in sooner and spend less on renovation. To complete the look, add the optional top-up furniture package.
                        </p>
                    </motion.div>

                    {/* Package Items */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
                    >
                        {packageItems.map((item) => (
                            <div key={item} className="flex items-start gap-3 p-4 rounded-xl bg-cream/50 border border-secondary/5">
                                <Check className="w-4 h-4 text-premium-sage mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-secondary/80 font-medium leading-snug">{item}</span>
                            </div>
                        ))}
                    </motion.div>

                    {/* 5-Image Gallery — full images, no cropping */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col gap-3"
                    >
                        {/* Row 1: master bedroom full width */}
                        <div className="rounded-2xl overflow-hidden">
                            <img
                                src="/images/Klemeru 5/interior-master-bedroom.webp"
                                alt="Master bedroom with built-in dressing table"
                                className="w-full h-auto block"
                            />
                        </div>
                        {/* Row 2: dining + dry kitchen */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="rounded-2xl overflow-hidden">
                                <img
                                    src="/images/Klemeru 5/interior-dining.webp"
                                    alt="Dining area and dry kitchen"
                                    className="w-full h-auto block"
                                />
                            </div>
                            <div className="rounded-2xl overflow-hidden">
                                <img
                                    src="/images/Klemeru 5/interior-dry-kitchen.webp"
                                    alt="Dry kitchen cabinets"
                                    className="w-full h-auto block"
                                />
                            </div>
                        </div>
                        {/* Row 3: wet kitchen + bedroom 3 */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="rounded-2xl overflow-hidden">
                                <img
                                    src="/images/Klemeru 5/interior-wet-kitchen.webp"
                                    alt="Wet kitchen cabinets"
                                    className="w-full h-auto block"
                                />
                            </div>
                            <div className="rounded-2xl overflow-hidden">
                                <img
                                    src="/images/Klemeru 5/interior-bedroom-3.webp"
                                    alt="Third bedroom with built-in wardrobe"
                                    className="w-full h-auto block"
                                />
                            </div>
                        </div>
                    </motion.div>

                    <p className="text-center text-xs text-secondary/40 mt-6">*Semi-furnished package subject to terms and conditions. Interiors shown: Klemeru 5 Single-Storey Cluster Semi-D. Artist's impression.</p>
                </div>
            </section>

        </>
    );
};

export default SemiFurnished;
