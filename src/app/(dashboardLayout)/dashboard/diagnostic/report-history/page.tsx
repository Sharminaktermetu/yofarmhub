// app/report/page.tsx (or page.jsx depending on setup)
"use client";

import { Card, CardContent } from "@/components/atoms/card";
import ReportCard from "@/components/common/ReportCard";
import { diagnosticRoutes } from "@/constants/end-point";
import { useFetchResourceQuery } from "@/redux/api/curd";
import { tagTypes } from "@/redux/tag-types";


export default function ReportPage() {

  const { data: diagnostic, isLoading: isDiagnosticLoading } = useFetchResourceQuery({
        url: diagnosticRoutes.getAllReports,
        tags: tagTypes.diagnostic
    })

    const diagnosticData = diagnostic?.result || [];



  return (
   <div className="min-h-screen bg-gray-50 p-6">
      <h2 className="text-xl font-semibold mb-6">Report History</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isDiagnosticLoading ? (
          // add skeleton loading state 4 cards make an array
          Array.from({ length: 4 }).map((_, index) => (
            <Card key={index} className="w-full max-w-lg shadow-sm border border-gray-200 h-52">
              <CardContent className="p-6 space-y-4 text-sm">
                <p className="animate-pulse "> </p>
              </CardContent>
            </Card>
          ))
        ) : (
          diagnosticData.map((report: any, index: number) => (
            <ReportCard key={index} report={report} />
          ))
        )}
      </div>
    </div>
  );
}
