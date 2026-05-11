export type Doctor = {
  id: string;
  name: string;
  specialization: string;
  hospital: string;
  rating: number;
  experience: number;
  available: boolean;
  fee: number;
  initials: string;
  color: string;
  about: string;
};

export const doctors: Doctor[] = [
  { id: "1", name: "Dr. Arun Kumar", specialization: "Cardiologist", hospital: "GH Hospital", rating: 4.8, experience: 10, available: true, fee: 500, initials: "AK", color: "from-rose-400 to-pink-500", about: "Senior cardiologist specializing in interventional cardiology and preventive heart care." },
  { id: "2", name: "Dr. Priya Sharma", specialization: "Neurologist", hospital: "Indira Gandhi Hospital", rating: 4.7, experience: 8, available: false, fee: 700, initials: "PS", color: "from-violet-400 to-purple-500", about: "Neurologist with expertise in stroke management and migraine treatment." },
  { id: "3", name: "Dr. John Mathew", specialization: "Orthopedic", hospital: "JIPMER", rating: 4.9, experience: 12, available: true, fee: 600, initials: "JM", color: "from-amber-400 to-orange-500", about: "Orthopedic surgeon specialized in joint replacement and sports injuries." },
  { id: "4", name: "Dr. Meena Ravi", specialization: "Dermatologist", hospital: "Sigma Hospital", rating: 4.6, experience: 7, available: true, fee: 450, initials: "MR", color: "from-teal-400 to-cyan-500", about: "Dermatologist focused on skin health, acne and cosmetic dermatology." },
  { id: "5", name: "Dr. David Kumar", specialization: "General Physician", hospital: "City Medical Center", rating: 4.5, experience: 9, available: false, fee: 300, initials: "DK", color: "from-emerald-400 to-green-500", about: "Family physician offering comprehensive primary care for all ages." },
];

export type BloodBank = {
  id: string;
  group: string;
  status: "Available" | "Low Stock" | "Limited" | "Emergency";
  bank: string;
  units: number;
  distance: string;
};

export const bloodBanks: BloodBank[] = [
  { id: "1", group: "O+", status: "Available", bank: "GH Blood Bank", units: 24, distance: "1.2 km" },
  { id: "2", group: "A+", status: "Low Stock", bank: "JIPMER Blood Center", units: 6, distance: "2.4 km" },
  { id: "3", group: "B+", status: "Available", bank: "Sigma Blood Bank", units: 18, distance: "3.1 km" },
  { id: "4", group: "AB-", status: "Emergency", bank: "City Blood Hub", units: 1, distance: "4.7 km" },
  { id: "5", group: "O-", status: "Limited", bank: "Indira Gandhi Blood Bank", units: 4, distance: "5.5 km" },
];

export type MedicalEvent = {
  id: string;
  title: string;
  location: string;
  date: string;
  type: string;
  attendees: number;
};

export const events: MedicalEvent[] = [
  { id: "1", title: "Free Diabetes Checkup Camp", location: "Pondicherry", date: "Tomorrow • 9:00 AM", type: "Health Camp", attendees: 240 },
  { id: "2", title: "Blood Donation Camp", location: "JIPMER", date: "Sunday • 10:00 AM", type: "Donation", attendees: 480 },
  { id: "3", title: "Vaccination Drive", location: "Chennai", date: "15 June • 8:00 AM", type: "Vaccination", attendees: 1200 },
  { id: "4", title: "Women Health Awareness Program", location: "GH Hospital", date: "20 June • 11:00 AM", type: "Awareness", attendees: 320 },
  { id: "5", title: "Eye Checkup Camp", location: "Sigma Hospital", date: "25 June • 9:30 AM", type: "Health Camp", attendees: 180 },
];

export type Report = {
  id: string;
  title: string;
  date: string;
  doctor: string;
  summary: string;
  status: "Normal" | "Attention" | "Critical";
};

export const reports: Report[] = [
  { id: "1", title: "Blood Sugar Test", date: "12 May 2026", doctor: "Dr. Arun Kumar", status: "Attention", summary: "Your sugar level is above the normal range. Reduce sugar intake and consult your doctor for follow-up." },
  { id: "2", title: "Complete Blood Count", date: "28 Apr 2026", doctor: "Dr. David Kumar", status: "Normal", summary: "All CBC values are within normal range. Continue maintaining a balanced diet." },
  { id: "3", title: "Lipid Profile", date: "10 Apr 2026", doctor: "Dr. Arun Kumar", status: "Attention", summary: "LDL cholesterol slightly elevated. Recommend cardio exercise 30 mins/day." },
  { id: "4", title: "Thyroid Panel", date: "02 Mar 2026", doctor: "Dr. Priya Sharma", status: "Normal", summary: "TSH, T3, T4 all within healthy range." },
];
