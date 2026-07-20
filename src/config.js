/**
 * Site-wide business info — edit everything here in one place.
 */
export const SITE = {
  name: "SHUBH FIT",
  tagline: "THE GYM",
  phoneDisplay: "+91 99999 99999",
  phoneRaw: "919999999999", // used for tel: and WhatsApp links (country code, no + or spaces)
  address: "SHUBH FIT | THE GYM, Main Road, Your City", // TODO: real address
  timings: {
    week: "Mon – Sat: 5:30 AM – 10:00 AM  |  4:30 PM – 10:00 PM",
    sunday: "Sunday: Closed (rest day earned 💪)",
  },
  socials: {
    instagram: "#",
    facebook: "#",
    googleMaps: "https://share.google/f8U8PC6Whvayyq973",
  },
};

export const waLink = (text) =>
  `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(text)}`;
