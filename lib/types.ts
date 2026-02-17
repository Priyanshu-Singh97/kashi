export interface Guide {
  id: string;
  name: string;
  image: string;
  specialization: string[];
  languages: string[];
  experience: string;
  rating: number;
  reviewCount: number;
  pricePerHour: number;
  bio: string;
  availability: string[];
  verified: boolean;
}

export interface Booking {
  id: string;
  guideId: string;
  guideName: string;
  userId: string;
  date: string;
  time: string;
  tourType: string;
  duration: number;
  totalPrice: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "visitor" | "guide" | "admin";
  avatar?: string;
}

export type TourType =
  | "Heritage Walk"
  | "Food Trail"
  | "Spiritual Tour"
  | "Photography Walk"
  | "Night Exploration"
  | "Boat Ride & Ghats";
