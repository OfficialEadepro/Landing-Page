import { useEffect, useState } from 'react';
import { BedDouble, Bath, Ruler, LayoutGrid, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

type FloorPlan = { src: string; label: string };

const plan = (file: string, label = '') => ({ src: `/images/Floor Plans/${file}`, label });

// Unit types on the landing page. Only cards with show: true appear — keep it to 3 at most.
// Keep the names in step with PROPERTY_TYPES in leads.ts.
const properties = [
    {
        name: 'Single-Storey Terrace',
        tagline: '"The Smart Starter."',
        image: '/images/Single Storey.webp',
        lot: "22' x 70'",
        beds: '4 Beds',
        baths: '2 Baths',
        price: 'RM 1,588',
        badge: 'Most Popular',
        note: 'The most-taken unit in Klemeru.',
        floorPlans: [plan('single-storey-terrace.webp')],
        show: true,
    },
    {
        name: 'Double-Storey Terrace',
        tagline: '"For Growing Families."',
        image: '/images/Double Storey.webp',
        lot: "22' x 75'",
        beds: '4 Beds',
        baths: '3 Baths',
        price: 'RM 2,118',
        badge: 'Last Unit',
        note: 'Only 1 unit left.',
        floorPlans: [plan('double-storey-terrace-ground.webp', 'Ground Floor'), plan('double-storey-terrace-first.webp', 'First Floor')],
        show: true,
    },
    {
        name: 'Single-Storey Cluster Semi-D',
        tagline: '"The Home That Knows."',
        image: '/images/Klemeru 5/semi-d-card.webp',
        lot: "45' x 70'",
        beds: '4 Beds',
        baths: '3 Baths',
        price: 'RM 2,918++',
        badge: 'New Launch',
        note: 'Smart home, solar and semi-furnished, all on one level.',
        floorPlans: [plan('single-storey-semi-d.webp')],
        show: true,
    },
    {
        name: '1.5-Storey Semi-D',
        tagline: '"The Family Flagship."',
        image: '/images/Semi D 1.5 Storey.jpg',
        lot: "45' x 70'",
        beds: '5 Beds',
        baths: '3 Baths',
        price: 'RM 2,918',
        badge: 'Last Unit',
        note: 'Only 1 unit left.',
        floorPlans: [] as FloorPlan[],
        show: false,
    },
].filter((property) => property.show);

type Property = (typeof properties)[number];

const FloorPlanModal = ({ property, onClose }: { property: Property; onClose: () => void }) => {
    useEffect(() => {
        const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-secondary/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={`${property.name} floor plan`}
        >
            <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto p-5 sm:p-6"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-cream hover:bg-secondary/10 flex items-center justify-center text-secondary transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
                <h3 className="text-xl font-display font-bold text-secondary pr-10">{property.name}</h3>
                <p className="text-xs text-secondary/60 font-bold uppercase tracking-wider mt-1">
                    {property.beds} · {property.baths} · {property.lot}
                </p>
                <div className="flex justify-center gap-4 mt-5">
                    {property.floorPlans.map((floorPlan) => (
                        <figure key={floorPlan.src} className="flex flex-col items-center min-w-0">
                            <img
                                src={floorPlan.src}
                                alt={`${property.name} ${floorPlan.label || 'floor plan'}`}
                                className="max-h-[62vh] w-auto max-w-full object-contain"
                            />
                            {floorPlan.label && (
                                <figcaption className="text-xs font-bold uppercase tracking-widest text-secondary/60 mt-2">{floorPlan.label}</figcaption>
                            )}
                        </figure>
                    ))}
                </div>
                <p className="text-center text-[0.65rem] text-secondary/40 mt-4">Artist's impression.</p>
                <div className="text-center mt-4">
                    <a
                        href="#contact"
                        onClick={onClose}
                        className="inline-block bg-primary hover:bg-[#c4a059] text-white font-bold py-3 px-8 rounded-full shadow-lg uppercase tracking-widest text-xs transition-colors"
                    >
                        Book a Viewing
                    </a>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Gallery = () => {
    const [openPlan, setOpenPlan] = useState<Property | null>(null);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id="gallery" className="px-6 py-8 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-8"
                >
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block text-primary text-xs font-bold tracking-[0.3em] uppercase mb-3"
                    >
                        Your Future Home Awaits
                    </motion.span>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary leading-tight">
                        Join the Upcoming <br className="hidden md:block lg:hidden" />
                        <span className="text-primary">New Township.</span>
                    </h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: 80 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="h-1 bg-primary mx-auto mt-4 rounded-full"
                    ></motion.div>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
                >
                    {properties.map((property) => (
                        <motion.div
                            key={property.name}
                            variants={itemVariants}
                            className="bg-white rounded-xl overflow-hidden shadow-sm border border-secondary/5 group hover:shadow-lg transition-shadow flex flex-col"
                        >
                            <div className="relative h-52 md:h-44 overflow-hidden">
                                <img alt={property.name} loading="lazy" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" src={property.image} />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
                                {property.badge && (
                                    <span className="absolute top-3 left-3 bg-red-600 text-white text-[0.6rem] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg">
                                        {property.badge}
                                    </span>
                                )}
                            </div>
                            <div className="p-4 flex flex-col flex-1">
                                <h3 className="text-lg font-display font-bold text-secondary leading-snug">{property.name}</h3>
                                <p className="text-primary italic font-medium text-sm mb-2">{property.tagline}</p>
                                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[0.65rem] text-secondary/60 font-bold uppercase tracking-wider border-t border-secondary/10 pt-2.5 pb-2.5">
                                    <span className="flex items-center"><BedDouble className="text-primary w-3.5 h-3.5 mr-1.5" /> {property.beds}</span>
                                    <span className="flex items-center"><Bath className="text-primary w-3.5 h-3.5 mr-1.5" /> {property.baths}</span>
                                    {property.lot && <span className="flex items-center"><Ruler className="text-primary w-3.5 h-3.5 mr-1.5" /> {property.lot}</span>}
                                </div>
                                <div className="mt-auto pt-2.5 border-t border-secondary/10">
                                    <p className="text-[0.6rem] text-secondary/50 uppercase tracking-widest font-bold mb-0.5">Est. Installment From</p>
                                    <p className="text-primary font-display font-bold text-lg">{property.price} <span className="text-xs text-secondary/50 font-normal font-body">/month</span></p>
                                    <p className="text-[0.7rem] text-secondary/50 italic mt-1 leading-snug min-h-[1.75rem]">{property.note}</p>
                                    {property.floorPlans.length > 0 && (
                                        <button
                                            type="button"
                                            onClick={() => setOpenPlan(property)}
                                            className="mt-3 w-full flex items-center justify-center gap-2 border border-primary/40 text-primary hover:bg-primary hover:text-white font-bold py-2 rounded-lg uppercase tracking-widest text-[0.65rem] transition-colors"
                                        >
                                            <LayoutGrid className="w-3.5 h-3.5" /> View Floor Plan
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Brochure CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center mt-6"
                >
                    <a
                        href="#contact"
                        className="inline-block bg-primary hover:bg-[#c4a059] text-white font-bold py-3 px-10 rounded-full shadow-lg uppercase tracking-widest text-sm transition-colors"
                    >
                        Get Klemeru Ipoh Brochure
                    </a>
                </motion.div>
            </div>

            <AnimatePresence>
                {openPlan && <FloorPlanModal property={openPlan} onClose={() => setOpenPlan(null)} />}
            </AnimatePresence>
        </section>
    );
};

export default Gallery;
