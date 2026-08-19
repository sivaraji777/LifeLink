export type EmergencyRequestStatus =
  | "matching"
  | "accepted"
  | "confirmed"
  | "completed"
  | "declined"
  | "rejected";

export type DonorResponse = "accepted" | "declined";

export interface EmergencyRequest {
  id: string;
  patientId: string;
  patientName?: string;
  bloodGroupNeeded: string;
  bloodQtyNeeded: number;
  urgency: "regular" | "urgent" | "critical";
  cause?: string | null;
  targetHospitalId: string;
  targetHospitalName?: string;
  targetHospitalCity?: string;
  status: EmergencyRequestStatus;
  matchedDonorId?: string | null;
  matchedDonorName?: string | null;
  donorResponse?: DonorResponse | null;
  donorAcceptedAt?: unknown;
  hospitalConfirmedAt?: unknown;
  completedAt?: unknown;
  createdAt?: unknown;
}

export interface DonorProfile {
  d_name?: string;
  d_bloodgroup?: string;
  d_weight_kg?: number | string;
  d_dob?: string;
  d_dateLastDonation?: string;
  d_isLastDonation?: string;
  d_availableEmergency?: string;
  d_city?: string;
  d_lat?: number;
  d_lon?: number;
  lat?: number;
  lon?: number;
}

export interface RankedDonor {
  id: string;
  name: string;
  city?: string;
  distanceKm: number | null;
  score: number;
  profile: DonorProfile;
}
