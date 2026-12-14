# Paystack Donations

The donation page currently sends visitors to Paystack-hosted payment links
defined in `client/src/pages/Donate.tsx`. It does not initialize Paystack
Checkout in the site and does not need a Paystack public key or environment
variable.

To change the payment destinations, update `ONE_TIME_PAYMENT_LINK` and
`MONTHLY_PAYMENT_LINK` in that file using links created in the Paystack
Dashboard. Test the links before publishing.

Never put a Paystack secret key in frontend code or in a `VITE_` environment
variable. Vite variables are included in public browser assets. Any future
server-side Paystack integration must keep secret keys in server-side
environment variables.
