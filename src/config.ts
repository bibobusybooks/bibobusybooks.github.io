// Site-wide settings for Bibo Busy Books.
//
// PUBLIC_FORMS_URL = the Google Apps Script web app URL (see ../apps-script/SETUP.md).
// Set it in one of two ways:
//   1. Paste it below instead of the placeholder, or
//   2. Put PUBLIC_FORMS_URL=https://script.google.com/macros/s/.../exec in website/site/.env
//      (and as a repository variable for the GitHub Pages build).
// While it is still the placeholder, the forms show "Form not connected yet".
export const FORMS_PLACEHOLDER = '#APPS-SCRIPT-URL';
export const PUBLIC_FORMS_URL: string = import.meta.env.PUBLIC_FORMS_URL || FORMS_PLACEHOLDER;

export const SHOP_NAME = 'Bibo Busy Books';
