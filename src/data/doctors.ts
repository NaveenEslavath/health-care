export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image: string;
  rating: number;
  experience: number;
  location: string;
  isAvailable: boolean;
  consultationFee: number;
  about: string;
  education: string[];
  languages: string[];
  availableSlots: {
    date: string;
    times: string[];
  }[];
}

import sarahJohnsonImg from "@/assets/doctor-sarah-johnson.jpg";
import michaelChenImg from "@/assets/doctor-michael-chen.jpg";
import emilyRodriguezImg from "@/assets/doctor-emily-rodriguez.jpg";
import davidKumarImg from "@/assets/doctor-david-kumar.jpg";
import lisaThompsonImg from "@/assets/doctor-lisa-thompson.jpg";
import jamesWilsonImg from "@/assets/doctor-james-wilson.jpg";

export const doctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialization: "Cardiologist",
    image: sarahJohnsonImg,
    rating: 4.9,
    experience: 15,
    location: "New York Medical Center",
    isAvailable: true,
    consultationFee: 200,
    about: "Dr. Sarah Johnson is a board-certified cardiologist with over 15 years of experience in treating cardiovascular diseases. She specializes in preventive cardiology and advanced cardiac imaging.",
    education: ["MD from Harvard Medical School", "Residency at Johns Hopkins Hospital", "Fellowship in Interventional Cardiology"],
    languages: ["English", "Spanish", "French"],
    availableSlots: [
      {
        date: "2024-08-15",
        times: ["09:00 AM", "10:30 AM", "02:00 PM", "04:30 PM"]
      },
      {
        date: "2024-08-16",
        times: ["09:30 AM", "11:00 AM", "01:30 PM", "03:00 PM"]
      },
      {
        date: "2024-08-17",
        times: ["10:00 AM", "11:30 AM", "02:30 PM", "04:00 PM"]
      }
    ]
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    specialization: "Pediatrician",
    image: michaelChenImg,
    rating: 4.8,
    experience: 12,
    location: "Children's Healthcare Center",
    isAvailable: true,
    consultationFee: 150,
    about: "Dr. Michael Chen is a dedicated pediatrician committed to providing comprehensive healthcare for children from infancy through adolescence. He has a special interest in developmental pediatrics.",
    education: ["MD from Stanford University", "Pediatric Residency at UCSF", "Board Certified in Pediatrics"],
    languages: ["English", "Mandarin", "Cantonese"],
    availableSlots: [
      {
        date: "2024-08-15",
        times: ["08:30 AM", "10:00 AM", "01:00 PM", "03:30 PM"]
      },
      {
        date: "2024-08-16",
        times: ["09:00 AM", "10:30 AM", "12:30 PM", "02:30 PM"]
      }
    ]
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    specialization: "Dermatologist",
    image: emilyRodriguezImg,
    rating: 4.7,
    experience: 10,
    location: "Skin Care Specialists",
    isAvailable: false,
    consultationFee: 180,
    about: "Dr. Emily Rodriguez is a board-certified dermatologist specializing in medical, surgical, and cosmetic dermatology. She is known for her expertise in treating skin cancer and advanced cosmetic procedures.",
    education: ["MD from UCLA", "Dermatology Residency at Mayo Clinic", "Fellowship in Mohs Surgery"],
    languages: ["English", "Spanish"],
    availableSlots: []
  },
  {
    id: "4",
    name: "Dr. David Kumar",
    specialization: "Orthopedic Surgeon",
    image: davidKumarImg,
    rating: 4.9,
    experience: 18,
    location: "Orthopedic Excellence Center",
    isAvailable: true,
    consultationFee: 250,
    about: "Dr. David Kumar is a highly experienced orthopedic surgeon specializing in joint replacement and sports medicine. He has performed over 3000 successful surgeries.",
    education: ["MD from Johns Hopkins", "Orthopedic Surgery Residency at Hospital for Special Surgery", "Sports Medicine Fellowship"],
    languages: ["English", "Hindi", "Tamil"],
    availableSlots: [
      {
        date: "2024-08-15",
        times: ["11:00 AM", "01:30 PM", "03:30 PM"]
      },
      {
        date: "2024-08-16",
        times: ["10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM"]
      },
      {
        date: "2024-08-17",
        times: ["09:30 AM", "11:30 AM", "01:00 PM"]
      }
    ]
  },
  {
    id: "5",
    name: "Dr. Lisa Thompson",
    specialization: "Neurologist",
    image: lisaThompsonImg,
    rating: 4.8,
    experience: 14,
    location: "Brain & Spine Institute",
    isAvailable: true,
    consultationFee: 220,
    about: "Dr. Lisa Thompson is a neurologist with extensive experience in treating neurological disorders including epilepsy, migraines, and movement disorders.",
    education: ["MD from Yale University", "Neurology Residency at Cleveland Clinic", "Fellowship in Epilepsy"],
    languages: ["English", "German"],
    availableSlots: [
      {
        date: "2024-08-15",
        times: ["09:00 AM", "11:00 AM", "02:30 PM"]
      },
      {
        date: "2024-08-16",
        times: ["08:30 AM", "10:30 AM", "01:00 PM", "03:30 PM"]
      }
    ]
  },
  {
    id: "6",
    name: "Dr. James Wilson",
    specialization: "Gastroenterologist",
    image: jamesWilsonImg,
    rating: 4.6,
    experience: 11,
    location: "Digestive Health Center",
    isAvailable: true,
    consultationFee: 190,
    about: "Dr. James Wilson specializes in digestive disorders and has expertise in advanced endoscopic procedures and inflammatory bowel disease management.",
    education: ["MD from University of Michigan", "Internal Medicine Residency", "Gastroenterology Fellowship at Mayo Clinic"],
    languages: ["English"],
    availableSlots: [
      {
        date: "2024-08-15",
        times: ["10:00 AM", "12:30 PM", "03:00 PM"]
      },
      {
        date: "2024-08-17",
        times: ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"]
      }
    ]
  }
];

export const specializations = [
  "All Specializations",
  "Cardiologist",
  "Pediatrician", 
  "Dermatologist",
  "Orthopedic Surgeon",
  "Neurologist",
  "Gastroenterologist"
];