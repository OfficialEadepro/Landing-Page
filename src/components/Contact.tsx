import { useState } from 'react';
import { motion } from 'framer-motion';
import { BUDGET_OPTIONS, PROPERTY_TYPES, TIME_OPTIONS, goToThankYou, sendLead, todayIso } from '../leads';

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async () => {
        const name = (document.getElementById('name') as HTMLInputElement).value.trim();
        const phone = (document.getElementById('phone') as HTMLInputElement).value.trim();
        const interestRadio = document.querySelector('input[name="interest"]:checked') as HTMLInputElement;
        const interest = interestRadio ? interestRadio.value : '';
        const budget = (document.getElementById('budget') as HTMLSelectElement).value;
        const date = (document.getElementById('date') as HTMLInputElement).value;
        const time = (document.getElementById('time') as HTMLSelectElement).value;

        if (!name) {
            alert("Please enter your full name.");
            return;
        }

        if (!phone) {
            alert("Please enter your phone number.");
            return;
        }

        if (!interest) {
            alert("Please select an interested property.");
            return;
        }

        if (!budget) {
            alert("Please select your monthly installment budget.");
            return;
        }

        if (!date || !time) {
            alert("Please select both a date and time for your appointment.");
            return;
        }

        setIsSubmitting(true);

        const agent = await sendLead({
            fullName: name,
            phoneNumber: phone,
            property: interest,
            monthlyBudget: budget,
            preferredDate: date,
            preferredTime: time,
            source: 'Book Appointment Form',
        });

        goToThankYou('appointment_form', `Hi, I saw your landing page on Google and I would like to book an appointment.\nName: ${name}\nPhone: ${phone}\nInterest: ${interest}\nBudget: ${budget}\nDate: ${date}\nTime: ${time}`, agent);
    };

    return (
        <section id="contact" className="px-8 py-16 overflow-hidden">
            <div className="max-w-xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-10"
                >
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4"
                    >
                        Let's Talk
                    </motion.span>
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary leading-tight">
                        Connect with <span className="text-primary">Us.</span>
                    </h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: 80 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="h-1 bg-primary mx-auto mt-6 rounded-full"
                    ></motion.div>
                    <p className="text-secondary/70 mt-4 leading-relaxed">
                        Ready to secure your future home? Contact our sales team today for a private viewing or more information about Klemeru.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bg-cream/30 p-8 rounded-2xl border border-secondary/5 shadow-sm"
                >
                    <form className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="space-y-1"
                        >
                            <label className="block text-xs font-bold text-secondary/60 uppercase tracking-widest ml-1" htmlFor="name">Full Name</label>
                            <input
                                className="block w-full rounded-lg border-secondary/20 bg-cream/50 text-secondary focus:border-primary focus:ring-primary py-4 px-5 text-sm transition-all focus:bg-white"
                                id="name"
                                placeholder="Enter your name"
                                type="text"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-1"
                        >
                            <label className="block text-xs font-bold text-secondary/60 uppercase tracking-widest ml-1" htmlFor="phone">Phone Number</label>
                            <input
                                className="block w-full rounded-lg border-secondary/20 bg-cream/50 text-secondary focus:border-primary focus:ring-primary py-4 px-5 text-sm transition-all focus:bg-white"
                                id="phone"
                                placeholder="+60"
                                type="tel"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="space-y-3"
                        >
                            <label className="block text-xs font-bold text-secondary/60 uppercase tracking-widest ml-1">Interested Property</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="interest-group">
                                {PROPERTY_TYPES.map((type) => (
                                    <label key={type} className="flex items-center space-x-3 p-3 rounded-lg border border-secondary/20 bg-cream/50 cursor-pointer hover:bg-white transition-all">
                                        <input
                                            type="radio"
                                            name="interest"
                                            value={type}
                                            className="form-radio text-primary focus:ring-primary h-4 w-4"
                                        />
                                        <span className="text-sm text-secondary">{type}</span>
                                    </label>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.35 }}
                            className="space-y-1"
                        >
                            <label className="block text-xs font-bold text-secondary/60 uppercase tracking-widest ml-1" htmlFor="budget">Monthly Installment Budget</label>
                            <select
                                className="block w-full rounded-lg border-secondary/20 bg-cream/50 text-secondary focus:border-primary focus:ring-primary py-4 px-5 text-sm transition-all focus:bg-white"
                                id="budget"
                            >
                                <option value="">Select Budget</option>
                                {BUDGET_OPTIONS.map((budget) => (
                                    <option key={budget} value={budget}>{budget}</option>
                                ))}
                            </select>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className="space-y-1"
                            >
                                <label className="block text-xs font-bold text-secondary/60 uppercase tracking-widest ml-1" htmlFor="date">Preferred Date</label>
                                <input
                                    className="block w-full rounded-lg border-secondary/20 bg-cream/50 text-secondary focus:border-primary focus:ring-primary py-4 px-5 text-sm transition-all focus:bg-white"
                                    id="date"
                                    type="date"
                                    min={todayIso()}
                                />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                                className="space-y-1"
                            >
                                <label className="block text-xs font-bold text-secondary/60 uppercase tracking-widest ml-1" htmlFor="time">Preferred Time</label>
                                <select
                                    className="block w-full rounded-lg border-secondary/20 bg-cream/50 text-secondary focus:border-primary focus:ring-primary py-4 px-5 text-sm transition-all focus:bg-white"
                                    id="time"
                                >
                                    <option value="">Select Time</option>
                                    {TIME_OPTIONS.map((time) => (
                                        <option key={time} value={time}>{time}</option>
                                    ))}
                                </select>
                            </motion.div>
                        </div>

                        <div className="pt-6">
                            <motion.button
                                whileHover={isSubmitting ? undefined : { scale: 1.02, backgroundColor: "#B38F48" }}
                                whileTap={isSubmitting ? undefined : { scale: 0.98 }}
                                disabled={isSubmitting}
                                className="w-full bg-primary text-white font-bold py-5 rounded-lg shadow-xl uppercase tracking-[0.2em] text-sm transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                                type="button"
                                onClick={handleSubmit}
                            >
                                {isSubmitting ? 'Submitting...' : 'Book Appointment Now'}
                            </motion.button>
                            <p className="text-[0.65rem] text-center text-secondary/40 mt-6 leading-relaxed">
                                By submitting, you will be redirected to WhatsApp to complete your booking.
                            </p>
                        </div>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
