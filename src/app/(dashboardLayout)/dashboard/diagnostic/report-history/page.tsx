// app/report/page.tsx (or page.jsx depending on setup)
"use client";

import ReportCard from "@/components/common/ReportCard";
import { useEffect, useState } from "react";
 const fakeReports = [
  {
    doctorName: "Dr. Eme Rahman",
    speciality: "Dermatologist",
    degree: "MBBS, DDV.",
    doctorId: "DTHF6784F",
    bmdcNo: "JG8574J",
    availableDate: "Sunday, Monday, Friday",
    availableTime: "8:00 AM - 5:00 PM",
    patientName: "Ali Hassan",
    patientId: "PT20240612",
    status: "Completed",
    reportDate: "10 Oct, 2004, 08:00 AM",
    amount: 1600,
    tests: ["X-Ray", "Blood Test", "Covid Test"],
    doctorImage: "/doctor.jpg",
  },
  {
    doctorName: "Dr. Sara Hossain",
    speciality: "Cardiologist",
    degree: "MBBS, FCPS.",
    doctorId: "CARG7821",
    bmdcNo: "GH1235",
    availableDate: "Monday, Wednesday",
    availableTime: "9:00 AM - 3:00 PM",
    patientName: "Mehedi Hasan",
    patientId: "PT20240613",
    status: "Completed",
    reportDate: "15 Oct, 2004, 09:30 AM",
    amount: 2200,
    tests: ["ECG", "Blood Pressure"],
    doctorImage: "/doctor2.jpg",
  },
  {
    doctorName: "Dr. Zarin Alam",
    speciality: "Neurologist",
    degree: "MBBS, MD.",
    doctorId: "NEUR9320",
    bmdcNo: "HJ8790",
    availableDate: "Tuesday, Thursday",
    availableTime: "10:00 AM - 4:00 PM",
    patientName: "Fahim Rahman",
    patientId: "PT20240614",
    status: "Completed",
    reportDate: "18 Oct, 2004, 11:00 AM",
    amount: 3000,
    tests: ["MRI", "CT Scan"],
    doctorImage: "/doctor3.jpg",
  },
  {
    doctorName: "Dr. Rubel Karim",
    speciality: "Orthopedic",
    degree: "MBBS, MS.",
    doctorId: "ORTH4567",
    bmdcNo: "KL4567",
    availableDate: "Saturday, Sunday",
    availableTime: "8:00 AM - 2:00 PM",
    patientName: "Tania Jahan",
    patientId: "PT20240615",
    status: "Completed",
    reportDate: "20 Oct, 2004, 10:15 AM",
    amount: 1800,
    tests: ["X-Ray", "Bone Density Test"],
    doctorImage: "/doctor4.jpg",
  },
  {
    doctorName: "Dr. Mahfuz Rahman",
    speciality: "ENT Specialist",
    degree: "MBBS, DLO.",
    doctorId: "ENT8765",
    bmdcNo: "MN3492",
    availableDate: "Monday, Thursday",
    availableTime: "2:00 PM - 6:00 PM",
    patientName: "Asif Rahman",
    patientId: "PT20240616",
    status: "Completed",
    reportDate: "25 Oct, 2004, 01:00 PM",
    amount: 1400,
    tests: ["Hearing Test", "Throat Scan"],
    doctorImage: "/doctor5.jpg",
  },
  {
    doctorName: "Dr. Nabila Islam",
    speciality: "Gastroenterologist",
    degree: "MBBS, MD.",
    doctorId: "GAST3321",
    bmdcNo: "ZY5823",
    availableDate: "Tuesday, Friday",
    availableTime: "9:00 AM - 1:00 PM",
    patientName: "Sadia Noor",
    patientId: "PT20240617",
    status: "Completed",
    reportDate: "28 Oct, 2004, 10:00 AM",
    amount: 2500,
    tests: ["Endoscopy", "Liver Function Test"],
    doctorImage: "/doctor6.jpg",
  },
];


export default function ReportPage() {
  const [data, setData] = useState(null);

  // useEffect(() => {
  //   // Simulate API call
  //   const fetchData = async () => {
  //     const res = await fetch("/api/report"); // Replace with your real API
  //     const json = await res.json();
  //     setData(json);
  //   };

  //   fetchData();
  // }, []);

  // if (!data) return <p className="text-center mt-10">Loading...</p>;

  return (
   <div className="min-h-screen bg-gray-50 p-6">
      <h2 className="text-xl font-semibold mb-6">Report History</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fakeReports.map((report, index) => (
          <ReportCard key={index} report={report} />
        ))}
      </div>
    </div>
  );
}
