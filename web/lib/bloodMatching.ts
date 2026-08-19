import { differenceInYears, parse } from "date-fns";
import type { DonorProfile, EmergencyRequest, RankedDonor } from "@/types/emergency-request";

// Hackathon prototype rules only. Clinical validation is required before production use.
export const DONOR_MINIMUM_WEIGHT_KG = 50;
export const WHOLE_BLOOD_INTERVAL_DAYS = 56;

const COMPATIBLE_DONORS: Record<string, string[]> = {
  "O+": ["O+", "O-"],
  "O-": ["O-"],
  "A+": ["A+", "A-", "O+", "O-"],
  "A-": ["A-", "O-"],
  "B+": ["B+", "B-", "O+", "O-"],
  "B-": ["B-", "O-"],
  "AB+": ["AB+", "AB-", "A+", "A-", "B+", "B-", "O+", "O-"],
  "AB-": ["AB-", "A-", "B-", "O-"],
};

export function isBloodCompatible(donorGroup = "", recipientGroup = "") {
  return COMPATIBLE_DONORS[recipientGroup]?.includes(donorGroup) ?? false;
}

function parseDate(value?: string) {
  if (!value) return null;
  const parsed = parse(value, "yyyy-MM-dd", new Date());
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function isDonorEligible(profile: DonorProfile, now = new Date()) {
  const weight = Number(profile.d_weight_kg);
  if (profile.d_availableEmergency !== "yes" || weight < DONOR_MINIMUM_WEIGHT_KG) return false;

  if (profile.d_dob) {
    const dob = parseDate(profile.d_dob);
    if (!dob || differenceInYears(now, dob) < 18 || differenceInYears(now, dob) > 65) return false;
  }

  if (profile.d_isLastDonation === "yes" && profile.d_dateLastDonation) {
    const lastDonation = parseDate(profile.d_dateLastDonation);
    if (!lastDonation || (now.getTime() - lastDonation.getTime()) / 86400000 < WHOLE_BLOOD_INTERVAL_DAYS) {
      return false;
    }
  }

  return true;
}

export function distanceKm(
  from?: { lat?: number; lon?: number; d_lat?: number; d_lon?: number },
  to?: { lat?: number; lon?: number; h_lat?: number; h_lon?: number },
) {
  const fromLat = from?.lat ?? from?.d_lat;
  const fromLon = from?.lon ?? from?.d_lon;
  const toLat = to?.lat ?? to?.h_lat;
  const toLon = to?.lon ?? to?.h_lon;
  if (![fromLat, fromLon, toLat, toLon].every((value) => typeof value === "number")) return null;
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const latitudeDelta = toRadians((toLat as number) - (fromLat as number));
  const longitudeDelta = toRadians((toLon as number) - (fromLon as number));
  const a = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(toRadians(fromLat as number)) * Math.cos(toRadians(toLat as number)) * Math.sin(longitudeDelta / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function rankDonors(
  request: Pick<EmergencyRequest, "bloodGroupNeeded" | "targetHospitalCity">,
  donors: Array<{ id: string; profile: DonorProfile }>,
  hospital?: { h_lat?: number; h_lon?: number },
): RankedDonor[] {
  return donors
    .filter(({ profile }) => isBloodCompatible(profile.d_bloodgroup, request.bloodGroupNeeded) && isDonorEligible(profile))
    .map(({ id, profile }) => {
      const distance = distanceKm(profile, hospital);
      const cityBonus = profile.d_city && request.targetHospitalCity && profile.d_city.toLowerCase() === request.targetHospitalCity.toLowerCase() ? 25 : 0;
      const distanceBonus = distance === null ? 0 : Math.max(0, 25 - distance);
      return {
        id,
        name: profile.d_name || "Eligible donor",
        city: profile.d_city,
        distanceKm: distance,
        score: cityBonus + distanceBonus,
        profile,
      };
    })
    .sort((a, b) => b.score - a.score);
}
