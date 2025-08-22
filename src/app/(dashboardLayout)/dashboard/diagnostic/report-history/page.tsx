// app/report/page.tsx (or page.jsx depending on setup)
"use client";

import { Card, CardContent } from "@/components/atoms/card";
import ReportCard, { Report } from "@/components/common/ReportCard";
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
      {/* diagnostic report is less than 1 add a message */}
      {diagnosticData.length < 1 && !isDiagnosticLoading && (
        <p className="text-gray-500 text-center">No diagnostic reports added yet.</p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isDiagnosticLoading ? (
          // add skeleton loading state 4 cards make an array
          Array.from({ length: 4 }).map((_, index: number) => (
            <Card key={index} className="w-full max-w-lg shadow-sm border border-gray-200 h-52">
              <CardContent className="p-6 space-y-4 text-sm">
          <p className="animate-pulse "> </p>
              </CardContent>
            </Card>
          ))
        ) : (
          diagnosticData.map((report: Report, index: number) => (
            // if report is not found add a check if report is 0
            <div key={index}>
              {!report ? (
          <p>Report not found</p>
              ) : (
          <ReportCard report={report} />
              )}
            </div>
          ))
        )}

     
      </div>
    </div>
  );
}
