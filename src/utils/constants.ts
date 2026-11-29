export const CONTACT_INFO = {
  name: "Catherine",
  businessName: "La Kate des Sens",
  businessDesc: "Massage bien-être chez moi ou à votre domicile.",
  phone: "06 31 77 57 17",
  email: "la.kate.des.sens@gmail.com",
  location: "27410 Mesnil-en-Ouche",
  facebookUrl:
    "https://www.facebook.com/people/La-Kate-des-sens/61584117148125/",
  instagramUrl: "https://www.instagram.com/lakatedessens",
  tiktokUrl: "https://www.tiktok.com/@lakatedessens",
};

export const CONTACT_PARTNERSHIP = {
  secretDeMiel: "https://www.facebook.com/amelie.beaumet.3",
  laBelleVerte: "https://www.labelleverte-cosmetiquesnormands.com",
};

export interface OfferDates {
  start: string;
  end: string;
}

// Offset Paris : +01:00 en hiver, +02:00 en été
export const OFFERS_DATES = {
  christmas: {
    start: "2026-11-25T00:00:00+01:00",
    end: "2026-12-24T23:59:59+01:00",
  },
  newYear: {
    start: "2026-12-26T00:00:00+01:00",
    end: "2027-01-31T23:59:59+01:00",
  },
  valentine: {
    start: "2027-02-01T00:00:00+01:00",
    end: "2027-02-28T23:59:59+01:00",
  },
} as const satisfies Record<string, OfferDates>;
