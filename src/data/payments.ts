// How buyers can pay. Card / PayPal goes through Gumroad (automatic download).
// GCash, Maya and bank transfer are manual: the buyer scans the Boss's QR, pays, then sends the order form
// with the reference number. The Boss checks the payment and emails the files.
//
// To turn on a manual method: the Boss saves their own QR image in public/pay/ (e.g. public/pay/gcash-qr.png)
// and sets `qr` below to its path. While `qr` is null the method shows "coming soon".
// Never write account numbers here: the QR image carries the account details.
export interface PayMethod {
  id: 'card' | 'gcash' | 'maya' | 'bank';
  label: string;
  note: string;
  qr: string | null; // e.g. '/pay/gcash-qr.png'
  manual: boolean;
}

export const PAY_METHODS: PayMethod[] = [
  { id: 'card', label: 'Credit / debit card or PayPal', note: 'Secure checkout on Gumroad, charged in USD. Your download comes right away.', qr: null, manual: false },
  { id: 'gcash', label: 'GCash', note: 'Scan the QR with GCash, pay the peso total, then send the form below.', qr: null, manual: true },
  { id: 'maya', label: 'Maya', note: 'Scan the QR with Maya, pay the peso total, then send the form below.', qr: null, manual: true },
  { id: 'bank', label: 'Bank transfer (InstaPay)', note: 'Scan the InstaPay QR in your bank app, pay the peso total, then send the form below.', qr: null, manual: true },
];
