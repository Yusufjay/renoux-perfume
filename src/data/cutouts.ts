import type { StaticImageData } from "next/image";
import cutoutNX from "@/app/fragrances/[slug]/cutout/NX.png";
import cutoutRG from "@/app/fragrances/[slug]/cutout/RG.png";
import cutoutOR from "@/app/fragrances/[slug]/cutout/OR.png";
import cutoutEK from "@/app/fragrances/[slug]/cutout/EK.png";
import cutoutLD from "@/app/fragrances/[slug]/cutout/LD.png";
import cutoutVN from "@/app/fragrances/[slug]/cutout/VN.png";

export const cutoutMap: Record<string, StaticImageData> = {
  noxelle: cutoutNX,
  roughe: cutoutRG,
  "ocean-rogue": cutoutOR,
  "ethereal-kiss": cutoutEK,
  "luminous-dew": cutoutLD,
  "velvet-noire": cutoutVN,
};
