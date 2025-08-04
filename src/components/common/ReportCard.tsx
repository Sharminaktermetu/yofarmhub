// components/ReportCard.tsx
import { Card, CardContent } from "@/components/atoms/card";
import { CheckCircle2 } from "lucide-react";

type ReportCardProps = {
  report: {
    doctorName: string;
    speciality: string;
    degree: string;
    doctorId: string;
    bmdcNo: string;
    availableDate: string;
    availableTime: string;
    patientName: string;
    patientId: string;
    status: string;
    reportDate: string;
    amount: number;
    tests: string[];
    doctorImage?: string;
  };
};

export default function ReportCard({ report }: ReportCardProps) {
  const reportFields = [
    { label: "Doctor ID", value: report.doctorId },
    { label: "BMDC No", value: report.bmdcNo },
    { label: "Available Date", value: report.availableDate },
    { label: "Available Time", value: report.availableTime },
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
          <img
            src={report.doctorImage || "/avatar.png"}
            alt="Doctor"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-base">{report.doctorName}</h3>
            <p className="text-blue-600 text-sm">{report.speciality}</p>
            <p className="text-xs text-gray-500">{report.degree}</p>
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
            {report.tests.map((test, idx) => (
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
