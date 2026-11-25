// Which ad or link brought the visitor here — the utm_* tags you put on your ad links,
// plus the click ids Google and Meta add on their own.
//
// Captured once when the visitor lands, kept in sessionStorage for the rest of the visit,
// then attached to every lead (so it lands in the Google Sheet) and to the GTM conversion.

const CAMPAIGN_KEY = 'klemeru:campaign';

export type Campaign = {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    utmContent?: string;
    utmTerm?: string;
    // Google's gclid / Meta's fbclid / TikTok's ttclid — sent even when the ad link carries no utm_* tags.
    clickId?: string;
};

const UTM_FIELDS: [keyof Campaign, string][] = [
    ['utmSource', 'utm_source'],
    ['utmMedium', 'utm_medium'],
    ['utmCampaign', 'utm_campaign'],
    ['utmContent', 'utm_content'],
    ['utmTerm', 'utm_term'],
];

const CLICK_ID_PARAMS = ['gclid', 'fbclid', 'ttclid'];

// Long enough for any real campaign name, short enough that a junk URL cannot bloat a sheet cell.
const clean = (value: string) => value.trim().slice(0, 100);

// Call once per page load. A visit that arrives with no tags keeps whatever was captured
// earlier in the same visit, so the tags survive the move to the thank-you page.
export const captureCampaign = () => {
    const params = new URLSearchParams(window.location.search);
    const campaign: Campaign = {};

    for (const [field, param] of UTM_FIELDS) {
        const value = params.get(param);
        if (value) campaign[field] = clean(value);
    }

    for (const param of CLICK_ID_PARAMS) {
        const value = params.get(param);
        if (value) {
            campaign.clickId = `${param}:${clean(value)}`;
            break;
        }
    }

    if (Object.keys(campaign).length === 0) return getCampaign();

    try {
        sessionStorage.setItem(CAMPAIGN_KEY, JSON.stringify(campaign));
    } catch {
        // Private browsing can block sessionStorage; the lead is still sent, just untagged.
    }

    return campaign;
};

export const getCampaign = (): Campaign => {
    try {
        const stored = sessionStorage.getItem(CAMPAIGN_KEY);
        if (stored) return JSON.parse(stored) as Campaign;
    } catch {
        // Blocked or unreadable storage — treat it as an untagged visit.
    }

    return {};
};
