/* Doggy Directory – public settings. Edit this file any time, no rebuild needed.
   Everything here is visible to visitors, so NEVER put secret keys in this file. */
window.DD_CONFIG={
  /* Your AI server address (see README step 3). Example: "https://doggy-ai.yourname.workers.dev" */
  AI_ENDPOINT:"",
  /* Payment links (Stripe Payment Link, Gumroad, Lemon Squeezy, Paddle...) */
  CHECKOUT_MONTHLY:"",
  CHECKOUT_YEARLY:"",
  /* Newsletter form endpoint (Formspree, Buttondown, Mailchimp...) */
  NEWSLETTER_URL:"",
  /* Amazon Associates tag. Use www.amazon.in for India */
  AMAZON_DOMAIN:"www.amazon.com",
  AFFILIATE_TAG:"",
  PRICES:{monthly:"$4.99",yearly:"$39"},
  FREE_PACK_LIMIT:3,
  /* Premium codes are checked on your AI server (PREMIUM_CODES secret), not here.
     Only used if AI_ENDPOINT is empty (testing). Anyone can read this list, so keep it empty in production. */
  PREMIUM_CODES_LOCAL:[],
  /* Copy protection (right-click, view-source and save shortcuts). See README for honest limits. */
  PROTECT:true
};
