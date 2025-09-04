export const cookiesContent = {
  meta: {
    title: "Cookie Policy — BE.AI",
    description: "Learn how BE.AI uses cookies and similar technologies to run our site and improve your experience. Control your cookie preferences here.",
    lastUpdated: "3 September 2025"
  },
  hero: {
    title: "Cookie Policy",
    subhead: "We use cookies and similar technologies to run this site and improve your experience. This page explains what they are, how we use them, and how you can control them."
  },
  preferenceButtons: {
    essentialOnly: "Allow essential only",
    acceptAll: "Accept all",
    openPreferences: "Open preferences",
    notice: "(Controls shown for transparency; you can change your choices at any time via \"Cookie settings\".)"
  },
  tableOfContents: [
    { id: "what-are-cookies", title: "What are cookies?" },
    { id: "how-we-use", title: "How we use cookies" },
    { id: "cookie-table", title: "Cookies & similar tech we may set" },
    { id: "controls", title: "How to control cookies" },
    { id: "updates", title: "Updates to this policy" },
    { id: "contact", title: "Contact us" }
  ],
  sections: {
    whatAreCookies: {
      title: "What are cookies?",
      content: `Cookies are small files placed on your device when you visit a website. We also use similar technologies such as localStorage, sessionStorage, and pixels/SDKs that perform related functions.`
    },
    howWeUse: {
      title: "How we use cookies",
      content: `We group cookies into the categories below. Non-essential cookies (Functional, Analytics, Marketing) will only load after you give consent.

**Essential (strictly necessary):** Required to operate the site, keep you logged in, prevent fraud, and remember your privacy choices.

**Functional:** Remember preferences and improve features (e.g., language, layout, chat widget state).

**Analytics:** Help us understand site usage so we can improve performance and content.

**Marketing:** Measure campaigns and deliver more relevant information.`
    },
    cookieTable: {
      title: "Cookies & similar tech we may set",
      content: `The exact cookies depend on your settings and which features you use. We'll keep this table updated.`,
      table: [
        {
          name: "[example_cookie]",
          purpose: "Essential session management",
          type: "1st",
          duration: "Session",
          provider: "BE.AI"
        },
        {
          name: "[pref_cookie]",
          purpose: "Stores your cookie preferences",
          type: "1st",
          duration: "6 months",
          provider: "BE.AI"
        },
        {
          name: "[analytics_cookie]",
          purpose: "Usage measurement (aggregated)",
          type: "1st/3rd",
          duration: "1–13 months",
          provider: "[Provider]"
        },
        {
          name: "[marketing_cookie]",
          purpose: "Campaign performance",
          type: "3rd",
          duration: "3 months",
          provider: "[Provider]"
        },
        {
          name: "[calendly_or_chat_storage]",
          purpose: "Scheduling/chat feature state",
          type: "3rd",
          duration: "Varies",
          provider: "[Provider]"
        }
      ]
    },
    controls: {
      title: "How to control cookies",
      content: `**On this site:** Use Cookie settings to change or withdraw consent anytime.

**Your browser:** Most browsers let you block/delete cookies. See your browser's help pages.

**Provider opt-outs:** Some services provide their own opt-out pages. Follow the links in our preference center where available.

Withdrawing consent won't affect the lawfulness of processing based on consent before its withdrawal, but it will stop new non-essential cookies from being set.`
    },
    updates: {
      title: "Updates to this policy",
      content: `We may update this policy to reflect changes to technology, law, or our services. We will update the Last updated date above and, where appropriate, notify you on this site.`
    },
    contact: {
      title: "Contact us",
      content: `Questions about cookies or your choices?

**Email:** customersupport@beaiassist.com`
    }
  },
  importantNotes: [
    "We do not set non-essential cookies until the user consents.",
    "Banner offers Accept all/Reject all with equal prominence on first layer; \"Open preferences\" for granular choices.",
    "Users can change or withdraw consent anytime via a persistent \"Cookie settings\" link."
  ]
};