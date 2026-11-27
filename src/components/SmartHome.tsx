import { motion } from 'framer-motion';
import { Lightbulb, Plug, Smartphone, Video } from 'lucide-react';

// Klemeru 5 only. Wording follows the approved Klemeru 5 website copy (9 Nov 2026);
// list only features confirmed in the Klemeru 5 fact sheet (Data Base 2).
const features = [
    {
        title: 'Face Recognition Smart Lock',
        body: 'Unlock with your face or fingerprint, and send guests a temporary PIN.',
        image: '/images/Klemeru 5/smart-lock.webp',
    },
    {
        title: 'Voice Control',
        body: 'An AI speaker that answers to your voice. Simply speak, and let your home respond.',
        image: '/images/Klemeru 5/smart-voice.webp',
    },
    {
        title: 'Smart Panel',
        body: 'Control your home at a touch, right from the wall.',
        image: '/images/Klemeru 5/smart-lighting.webp',
    },
    {
        title: 'Night Path Light',
        body: 'A soft, low glow that lights your way at night.',
        image: '/images/Klemeru 5/smart-night-path-light.webp',
    },
    {
        title: 'Outdoor Camera',
        body: 'Security and peace of mind, built into everyday living.',
        image: '/images/Klemeru 5/smart-outdoor-camera.webp',
    },
    {
        title: 'Robot Vacuum Cleaner',
        body: 'Clean floors, without lifting a finger.',
        image: '/images/Klemeru 5/smart-robot-vacuum.webp',
    },
];

const alsoIncluded = [
    { title: '2K Video Doorbell', body: 'Answer visitors from anywhere, with a parcel alert at the door.', icon: Video },
    { title: 'Sensor Light', body: 'Lights up as you walk in.', icon: Lightbulb },
    { title: 'Smart Plugs', body: 'Switch everyday appliances on or off from the app.', icon: Plug },
];

const SmartHome = () => {
    return (
        <section id="smart-home" className="px-6 py-20 bg-white overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Klemeru 5 · The Home That Knows</span>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary leading-tight">
                        Smart Home Living, <span className="text-primary">Built In</span>
                    </h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: 80 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="h-1 bg-primary mx-auto mt-6 rounded-full"
                    />
                    <p className="text-secondary/70 mt-6 max-w-2xl mx-auto leading-relaxed">
                        A door that recognises your face. An AI speaker that answers to your voice. Lights that greet you as you walk in.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                            className="bg-cream/40 rounded-2xl overflow-hidden border border-secondary/5 shadow-sm"
                        >
                            <img src={feature.image} alt={feature.title} loading="lazy" className="w-full aspect-video object-cover" />
                            <div className="p-5">
                                <h3 className="font-display font-bold text-secondary text-lg">{feature.title}</h3>
                                <p className="text-secondary/65 text-sm leading-relaxed mt-1">{feature.body}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-cream/60 rounded-3xl p-6 md:p-10 border border-secondary/5"
                >
                    <img
                        src="/images/Klemeru 5/smart-app.webp"
                        alt="Klemeru 5 smart home app"
                        loading="lazy"
                        className="w-full max-w-sm mx-auto rounded-2xl shadow-lg"
                    />
                    <div>
                        <span className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest">
                            <Smartphone className="w-4 h-4" /> One App
                        </span>
                        <h3 className="text-2xl md:text-3xl font-display font-bold text-secondary mt-2 leading-tight">
                            Your whole home, in your hand
                        </h3>
                        <p className="text-secondary/70 mt-3 leading-relaxed">
                            Everything runs from one app, so you stay in control whether you are at home or away.
                        </p>
                        <p className="text-xs font-bold uppercase tracking-widest text-secondary/50 mt-6 mb-3">Also included</p>
                        <ul className="space-y-3">
                            {alsoIncluded.map(({ title, body, icon: Icon }) => (
                                <li key={title} className="flex items-start gap-3">
                                    <span className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <Icon className="w-4 h-4 text-primary" />
                                    </span>
                                    <span className="text-sm text-secondary/70 leading-snug">
                                        <span className="font-bold text-secondary">{title}.</span> {body}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>

                <p className="text-center text-xs text-secondary/40 mt-6">
                    Smart home features come standard in every Klemeru 5 home. Artist's impression.
                </p>
            </div>
        </section>
    );
};

export default SmartHome;
