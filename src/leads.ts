// Lead capture: where enquiries are sent, and what happens right after someone submits.
// Phone / WhatsApp numbers live in siteConfig.ts — this file only decides what we do with them.

import { getCampaign } from './campaign';
import { ROTATION_ENDPOINT, WHATSAPP_AGENTS } from './siteConfig';

// Google Apps Script web app that writes each lead to the Google Sheet and emails the sales team.
const LEAD_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyJFQWHxq4_mBzG2gb89-wDJHfRR7nqM22yCh6XsJyX34MFXCBIC0NFTJ89JRuF6DKz4g/exec';

// The thank-you page reads the visitor's WhatsApp link from here, so their name and phone
// number never end up in the page URL (which analytics would record).
const PENDING_WHATSAPP_KEY = 'klemeru:pendingWhatsApp';
const AGENT_KEY = 'klemeru:agent';

// Shown on the floating WhatsApp button and to anyone who opens the thank-you page directly.
export const DEFAULT_WHATSAPP_MESSAGE = "Hi, I saw your landing page on Google and I'm interested in Klemeru";

export const PROPERTY_TYPES = [
    'Single-Storey Terrace',
    'Double-Storey Terrace',
    'Single-Storey Cluster Semi-D',
];

// Brackets follow the "Est. Installment From" prices shown in the Gallery section.
// The cheapest unit starts at RM 1,588 / month, so there is no bracket below RM 1,600.
export const BUDGET_OPTIONS = [
    'RM 1,600 - RM 2,500 / month',
    'RM 2,500 - RM 3,000 / month',
    'RM 3,000 - RM 3,500 / month',
    'Above RM 3,500 / month',
];

// Appointment slots — shared by the hero lead form and the Book Appointment form.
export const TIME_OPTIONS = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM',
];

// Earliest date the visitor can pick, in the yyyy-mm-dd format a date input expects.
export const todayIso = () => new Date().toISOString().split('T')[0];

export type Lead = {
    fullName: string;
    phoneNumber: string;
    property: string;
    monthlyBudget: string;
    preferredDate?: string;
    preferredTime?: string;
    // Which part of the page the lead came from — written to column K of the Google Sheet.
    source: string;
};

// Picks one of WHATSAPP_AGENTS for this visitor and keeps it, so they always reach the same person.
const visitorAgent = () => {
    try {
        const saved = sessionStorage.getItem(AGENT_KEY);
        if (saved && WHATSAPP_AGENTS.includes(saved)) return saved;
        const agent = WHATSAPP_AGENTS[Math.floor(Math.random() * WHATSAPP_AGENTS.length)];
        sessionStorage.setItem(AGENT_KEY, agent);
        return agent;
    } catch {
        return WHATSAPP_AGENTS[Math.floor(Math.random() * WHATSAPP_AGENTS.length)];
    }
};

export const whatsAppUrl = (message: string, agent = visitorAgent()) =>
    `https://wa.me/${agent}?text=${encodeURIComponent(message)}`;

// Uses the rotation sheet when it is set up; otherwise, or if it does not answer, the visitor's random agent.
export const nextAgent = async (source: string) => {
    if (!ROTATION_ENDPOINT) return visitorAgent();
    try {
        const response = await fetch(`${ROTATION_ENDPOINT}?source=${encodeURIComponent(source)}`, {
            signal: AbortSignal.timeout(4000),
        });
        const { agent } = await response.json();
        if (agent) return String(agent);
    } catch (error) {
        console.error('Agent rotation failed:', error);
    }
    return visitorAgent();
};

// Returns the agent this lead was given, so the visitor is sent to the same person.
export const sendLead = async (lead: Lead) => {
    const agent = await nextAgent(lead.source);

    // The campaign tags ride along automatically, so no form has to remember to pass them.
    const formData = new FormData();
    for (const [field, value] of Object.entries({ ...lead, agent, ...getCampaign() })) {
        if (value) formData.append(field, value);
    }

    try {
        await fetch(LEAD_ENDPOINT, { method: 'POST', body: formData });
    } catch (error) {
        // Never block the visitor on a failed write — they still get through to WhatsApp.
        console.error('Lead submission failed:', error);
    }

    return agent;
};

// Send the visitor to the thank-you page. That page — not the click — is where the
// conversion tag fires, so accidental taps that bounce straight back are not counted.
export const goToThankYou = (source: string, whatsappMessage: string, agent: string) => {
    try {
        sessionStorage.setItem(PENDING_WHATSAPP_KEY, whatsAppUrl(whatsappMessage, agent));
    } catch {
        // Private browsing can block sessionStorage; the thank-you page falls back to a generic message.
    }

    window.location.href = `/thank-you.html?src=${encodeURIComponent(source)}`;
};

// Used by the thank-you page only. Null when the visitor did not come from a form.
export const takePendingWhatsAppUrl = () => {
    try {
        const pending = sessionStorage.getItem(PENDING_WHATSAPP_KEY);
        sessionStorage.removeItem(PENDING_WHATSAPP_KEY);
        return pending;
    } catch {
        return null;
    }
};
