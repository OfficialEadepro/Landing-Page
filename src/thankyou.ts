// Drives /thank-you.html: fires the conversion event, then forwards the visitor to WhatsApp.
//
// In Google Tag Manager, trigger the conversion tag on the custom event "conversion_confirmed".
//
// The page behaves differently depending on how the visitor got here, because the two routes
// carry very different proof of intent:
//
//   Submitted a form  — they typed a name, a phone number and picked two dropdowns. That cannot
//                       happen by accident, and the lead is already in the Google Sheet, so the
//                       conversion is counted straight away and we forward them to WhatsApp.
//
//   Tapped WhatsApp   — a single tap, which is exactly what gets mis-tapped. Nothing is counted
//                       until they deliberately tap "Continue to WhatsApp" on this page. Someone
//                       who landed here by mistake simply leaves, and is never counted.

import './index.css';
import { getCampaign } from './campaign';
import { DEFAULT_WHATSAPP_MESSAGE, nextAgent, takePendingWhatsAppUrl, whatsAppUrl } from './leads';

declare global {
    interface Window {
        dataLayer?: Record<string, unknown>[];
        fbq?: (...args: unknown[]) => void;
    }
}

// Sources that already proved intent by filling in the form — see goToThankYou() in leads.ts.
const FORM_SOURCES = ['hero_lead_form', 'appointment_form'];

const AUTO_FORWARD_MS = 2000;
// Small grace period so the analytics request leaves the browser before we navigate away.
const HANDOFF_MS = 250;

const pendingUrl = takePendingWhatsAppUrl();
const source = new URLSearchParams(window.location.search).get('src') ?? 'direct';
const cameFromForm = FORM_SOURCES.includes(source);

// Form leads already got their agent on submit. Everyone else takes a turn only when they
// tap Continue, so visitors who leave without chatting do not use up an agent's turn.
const resolveWhatsAppUrl = async () =>
    pendingUrl ?? whatsAppUrl(DEFAULT_WHATSAPP_MESSAGE, cameFromForm ? undefined : await nextAgent(source));

const continueLink = document.getElementById('continue') as HTMLAnchorElement;
const status = document.getElementById('status') as HTMLElement;

continueLink.href = pendingUrl ?? whatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

let confirmed = false;

const confirmConversion = (confirmedBy: 'form_submit' | 'click') => {
    if (confirmed) return;
    confirmed = true;

    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({
        event: 'conversion_confirmed',
        lead_source: source,
        confirmed_by: confirmedBy,
        // Which ad brought them in — read these as Data Layer Variables in GTM.
        ...getCampaign(),
    });

    window.fbq?.('track', 'Lead');
};

let opening = false;

const openWhatsApp = async () => {
    if (opening) return;
    opening = true;
    status.textContent = 'Opening WhatsApp…';
    status.classList.remove('hidden');
    const [url] = await Promise.all([
        resolveWhatsAppUrl(),
        new Promise((resolve) => window.setTimeout(resolve, HANDOFF_MS)),
    ]);
    window.location.href = url;
};

continueLink.addEventListener('click', (event) => {
    event.preventDefault();
    confirmConversion(cameFromForm ? 'form_submit' : 'click');
    openWhatsApp();
});

if (cameFromForm) {
    // A real lead either way — count it now, in case they close the tab before WhatsApp opens.
    confirmConversion('form_submit');

    const autoRedirect = document.getElementById('auto-redirect') as HTMLElement;
    const progress = document.getElementById('progress') as HTMLElement;

    autoRedirect.classList.remove('hidden');
    status.classList.remove('hidden');
    progress.style.transition = `width ${AUTO_FORWARD_MS}ms linear`;
    requestAnimationFrame(() => {
        progress.style.width = '100%';
    });

    window.setTimeout(openWhatsApp, AUTO_FORWARD_MS);
} else {
    // Nothing is counted until this visitor taps the button themselves.
    (document.getElementById('badge-lead') as HTMLElement).style.display = 'none';
    (document.getElementById('badge-chat') as HTMLElement).style.display = 'flex';
    (document.getElementById('heading') as HTMLElement).textContent = 'Chat With Our Sales Team';
    (document.getElementById('message') as HTMLElement).textContent =
        'Tap the button below and we will open WhatsApp for you. Our team is ready to answer your questions about Klemeru.';
}
