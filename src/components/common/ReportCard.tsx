// components/ReportCard.tsx
import { Card, CardContent } from "@/components/atoms/card";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

type DoctorDetails = {
  BMDC_No: string;
  availableDate: string;
  availableTime: string;
  day: string[];
  designation?: string;
  qualifications?: string;
};

type Doctor = {
  uniqueId: string;
  avatar?: string;
  username?: string;
  doctor: DoctorDetails;
};

export type Report = {
  doctorName: string;
  speciality: string;
  degree: string;
  bmdcNo: string;
  availableDate: string;
  availableTime: string;
  patientName: string;
  patientId: string;
  status: string;
  reportDate: string;
  amount: number;
  testReport: string[];
  doctorImage?: string;
  doctor: Doctor;
};

type ReportCardProps = {
  report: Report;
};

export default function ReportCard({ report }: ReportCardProps) {

  
  const reportFields = [
    { label: "Doctor ID", value: report.doctor.uniqueId },
    { label: "BMDC No", value: report.doctor.doctor.BMDC_No },
    { label: "Available Date", value: report.doctor.doctor.day.map(sday => sday).join(", ") },
    { label: "Patient Name", value: report.patientName },
    { label: "Patient ID", value: report.patientId },
    {
      label: "Report Status",
      value: (
        <span className="text-green-600 font-medium flex items-center gap-1">
          <CheckCircle2 className="w-4 h-4" />
          {report.status}
        </span>
      ),
    },
    { label: "Report Date & Time", value: report.reportDate },
    { label: "Report Amount", value: `${report.amount} BDT` },
  ];

  return (
    <Card className="w-full max-w-lg shadow-sm border border-gray-200">
      <CardContent className="p-6 space-y-4 text-sm">
        {/* Doctor Info */}
        <div className="flex items-center gap-3">
          <Image
            width={48}
            height={48}
            src={report.doctor.avatar || "/avatar.png"}
            alt="Doctor"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-base">{report.doctor.username}</h3>
                <p className=" text-blue-600 text-sm font-semibold">{report.doctor.doctor.designation}</p>
            <p className="text-xs text-gray-500">{report.doctor.doctor.qualifications}</p>

          </div>
        </div>

        <div className="space-y-1 text-gray-700 text-[13px]">
          {reportFields.map((field, index) => (
            <div key={index} className="pb-1 flex  justify-between">
              <p>
                <span className="">{field.label}</span>
              </p>

              <p >
                <span className="font-medium">{field.value}</span>
              </p>
            </div>
          ))}
        </div>

        {/* Tests */}
        <div>
          <p className="text-sm font-semibold mb-1 mt-8">Test Report’s</p>
          <div className="flex flex-wrap gap-2">
            {report.testReport.map((test, idx) => (
              <span
                key={idx}
                className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full border"
              >
                {test}
              </span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
