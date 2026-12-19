export type DemoTrial = {
  id: string;
  nannyId: string;
  nannyName: string;
  nannyInitials: string;
  district: string;
  hourlyRate: number;
  durationDays: 2 | 3;
  startDate: string;
  hoursPerDay: string;
  careDistrict: string;
  children: string;
  message: string;
  status: "REQUESTED" | "ACCEPTED" | "COMPLETED" | "CANCELLED";
  rating?: number;
  review?: string;
  regularCare?: boolean;
  createdAt: string;
};

export const DEMO_TRIALS_KEY = "nk_demo_trial_requests_v1";
