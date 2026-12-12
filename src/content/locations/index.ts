import type { LocationPage, MarketId } from "./types";
import { markets } from "./markets";
import { location as london } from "./london";
import { location as manchester } from "./manchester";
import { location as birmingham } from "./birmingham";
import { location as edinburgh } from "./edinburgh";
import { location as new_york } from "./new-york";
import { location as los_angeles } from "./los-angeles";
import { location as chicago } from "./chicago";
import { location as miami } from "./miami";
import { location as mumbai } from "./mumbai";
import { location as delhi } from "./delhi";
import { location as bengaluru } from "./bengaluru";
import { location as hyderabad } from "./hyderabad";
import { location as toronto } from "./toronto";
import { location as vancouver } from "./vancouver";
import { location as montreal } from "./montreal";
import { location as calgary } from "./calgary";
import { location as dubai } from "./dubai";
import { location as abu_dhabi } from "./abu-dhabi";
import { location as sharjah } from "./sharjah";
import { location as ajman } from "./ajman";

/** Every city landing page, grouped by market in hub order. */
export const locations: LocationPage[] = [
  london, manchester, birmingham, edinburgh,
  new_york, los_angeles, chicago, miami,
  mumbai, delhi, bengaluru, hyderabad,
  toronto, vancouver, montreal, calgary,
  dubai, abu_dhabi, sharjah, ajman,
];

export const locationBySlug = new Map(locations.map((l) => [l.slug, l]));

export function locationsByMarket(id: MarketId): LocationPage[] {
  return locations.filter((l) => l.market === id);
}

export { markets };
export type { LocationPage, MarketId };
