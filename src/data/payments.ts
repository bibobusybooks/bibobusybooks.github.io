// How buyers can pay. Card / PayPal goes through Gumroad (automatic download).
// GCash and bank transfer are manual: the buyer scans the Boss's QR Ph code, pays, then sends the order form
// with the reference number. The Boss checks the payment and emails the files.
//
// To change a QR: put the new image in public/pay/ and update GCASH_QR / BANK_QR below (null = "coming soon").
// Never write account numbers here: the QR image carries the account details.
export interface PayMethod {
  id: 'card' | 'gcash' | 'bank';
  label: string;
  note: string;
  qr: string | null; // path in public/, e.g. '/pay/gcash-qr.png'
  manual: boolean;
}

// Boss's own QR Ph codes (both InstaPay, so any bank or e-wallet app can scan either one).
// Originals: input/payments/. Cropped copies in public/pay/ hide the referral promo and the partial mobile number.
const GCASH_QR = '/pay/gcash-qr.png';
const BANK_QR = '/pay/bank-qr.png';

export const PAY_METHODS: PayMethod[] = [
  { id: 'card', label: 'Credit / debit card or PayPal', note: 'Secure checkout on Gumroad, charged in USD. Your download comes right away.', qr: null, manual: false },
  { id: 'gcash', label: 'GCash', note: 'Open GCash, tap Scan, scan our QR Ph code, pay the peso total, then type the reference number below.', qr: GCASH_QR, manual: true },
  { id: 'bank', label: 'Bank transfer (InstaPay)', note: 'Open your bank app, choose Scan QR / QR Ph, scan our code, pay the peso total, then type the reference number below.', qr: BANK_QR, manual: true },
];
