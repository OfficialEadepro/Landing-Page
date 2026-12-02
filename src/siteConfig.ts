// Change the phone / WhatsApp numbers here — the whole site updates from this file.

// WhatsApp leads take turns between the agents listed in the "Agents" tab of the rotation Google Sheet.
// Paste that sheet's Apps Script web app URL here. Leave empty to send everyone to WHATSAPP_NUMBER.
export const ROTATION_ENDPOINT = '';

// Used when the rotation is off or does not answer in time. Digits only, no "+".
export const WHATSAPP_NUMBER = '60165500271';

// Footer phone list. display = shown on page, number = dialled on tap (keep the "+").
export const PHONE_NUMBERS = [
  { display: '+6016-5500 271', number: '+60165500271' },
  { display: '+6016-5500 500', number: '+60165500500' },
  { display: '+6012-3704 330', number: '+60123704330' },
  { display: '+6016-5500 992', number: '+60165500992' },
];
