import type { OfferDates } from "@utils/constants";

const isActiveOffer = (
  { start, end }: OfferDates,
  now: Date = new Date()
): boolean => now >= new Date(start) && now <= new Date(end);

export default isActiveOffer;
