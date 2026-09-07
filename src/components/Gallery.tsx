import { BedDouble, Bath, Ruler } from 'lucide-react';
import { motion } from 'framer-motion';

// Unit types shown on the landing page. Keep the names in step with PROPERTY_TYPES in leads.ts,
// so a visitor picks the same wording in the enquiry form that they read on the card.
const properties = [
    {
        name: 'Single-Storey Terrace',
        tagline: '"The Smart Starter."',
        image: '/images/Single Storey.webp',
        beds: '4 Beds',
        baths: '2 Baths',
        land: '1,540',
        price: 'RM 1,588',
        badge: 'Most Popular',
        note: 'The most-taken unit in Klemeru.',
    },
    {
        name: '1.5-Storey Semi-D',
        tagline: '"The Family Flagship."',
        image: '/images/Semi D 1.5 Storey.jpg',
        beds: '5 Beds',
        baths: '3 Baths',
        land: '3,154',
        price: 'RM 2,918',
        badge: 'Best Value',
        note: 'Semi-D living, below terrace pricing.',
    },
    {
        name: 'Double-Storey Terrace',
        tagline: '"For Growing Families."',
        image: '/images/Double Storey.webp',
        beds: '4 Beds',
        baths: '4 Baths',
        land: '3,046',
        price: 'RM 3,088++',
        badge: null,
        note: 'Corner lots only — intermediate lots fully sold.',
    },
    {
        name: 'Luxury Single-Storey Semi-D / Bungalow',
        tagline: '"The Luxury Legacy."',
        image: '/images/Luxury Semi D Bungalow.jpg',
        beds: '4 Beds',
        baths: '3 Baths',
        land: '5,543 - 6,588',
        price: 'RM 3,318++',
        badge: null,
        note: 'The largest lots in Klemeru.',
    },
];

const Gallery = () => {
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
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {properties.map((property) => (
                        <motion.div
                            key={property.name}
                            variants={itemVariants}
                            className="bg-white rounded-xl overflow-hidden shadow-sm border border-secondary/5 group hover:shadow-lg transition-shadow flex flex-col"
                        >
                            <div className="relative h-52 sm:h-32 overflow-hidden">
                                <img alt={property.name} loading="lazy" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" src={property.image} />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
                                {property.badge && (
                                    <span className="absolute top-3 left-3 bg-red-600 text-white text-[0.6rem] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg">
                                        {property.badge}
                                    </span>
                                )}
                            </div>
                            <div className="p-4 flex flex-col flex-1">
                                <h3 className="text-base font-display font-bold text-secondary leading-snug min-h-[2.75rem]">{property.name}</h3>
                                <p className="text-primary italic font-medium text-sm mb-2">{property.tagline}</p>
                                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[0.65rem] text-secondary/60 font-bold uppercase tracking-wider border-t border-secondary/10 pt-2.5 min-h-[3rem]">
                                    <span className="flex items-center"><BedDouble className="text-primary w-3.5 h-3.5 mr-1.5" /> {property.beds}</span>
                                    <span className="flex items-center"><Bath className="text-primary w-3.5 h-3.5 mr-1.5" /> {property.baths}</span>
                                    <span className="flex items-center"><Ruler className="text-primary w-3.5 h-3.5 mr-1.5" /> {property.land} sqft</span>
                                </div>
                                <div className="mt-auto pt-2.5 border-t border-secondary/10">
                                    <p className="text-[0.6rem] text-secondary/50 uppercase tracking-widest font-bold mb-0.5">Est. Installment From</p>
                                    <p className="text-primary font-display font-bold text-lg">{property.price} <span className="text-xs text-secondary/50 font-normal font-body">/month</span></p>
                                    <p className="text-[0.7rem] text-secondary/50 italic mt-1 leading-snug min-h-[1.75rem]">{property.note}</p>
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
        </section>
    );
};

export default Gallery;
