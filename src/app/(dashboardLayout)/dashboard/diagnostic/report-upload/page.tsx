"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/atoms/input";
import { Button } from "@/components/atoms/button";
import { Label } from "@/components/atoms/label";
import { Card, CardContent } from "@/components/atoms/card";
import { UploadCloud, FileText } from "lucide-react";
import { MultiSelectShadcn } from "@/components/atoms/MultiSelect";

const formSchema = z.object({
  doctorId: z.string().min(1, "Doctor ID is required"),
  patientId: z.string().min(1, "Patient ID is required"),
  amount: z.string().min(1, "Amount is required"),
  testReports: z.array(z.string()).min(1, "Select at least one test"),
  files: z
    .any()
    .refine((val) => val?.length > 0, {
      message: "At least one file is required",
    }),
});

type FormValues = z.infer<typeof formSchema>;

export default function ReportUploadForm() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      doctorId: "",
      patientId: "",
      amount: "",
      testReports: [],
      files: [],
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (fileList) {
      const filesArray = Array.from(fileList);
      setSelectedFiles(filesArray);
      setValue("files", filesArray);
    }
  };

  const handleReportChange = (value: string[]) => {
    setValue("testReports", value);
  };

const onSubmit = async (data: FormValues) => {
  const formData = new FormData();
  formData.append("doctorId", data.doctorId);
  formData.append("patientId", data.patientId);
  formData.append("amount", data.amount);
  formData.append("testReports", JSON.stringify(data.testReports));
  data.files.forEach((file: any) => {
    formData.append("files", file);
  });

  console.log("FormData Contents:");
  Array.from(formData.entries()).forEach(([key, value]) => {
    console.log(key, value);
  });

  // Uncomment for real API call
  // const res = await fetch("/api/upload", {
  //   method: "POST",
  //   body: formData,
  // });
};

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xl font-semibold mb-6">Report’s Upload</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Section */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label htmlFor="doctorId">Doctor ID</Label>
                  <Input
                    id="doctorId"
                    {...register("doctorId")}
                    placeholder="Enter Doctor ID"
                  />
                  {errors.doctorId && (
                    <p className="text-sm text-red-500 mt-1">
                      {errors.doctorId.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="patientId">Patient ID</Label>
                  <Input
                    id="patientId"
                    {...register("patientId")}
                    placeholder="Enter Patient ID"
                  />
                  {errors.patientId && (
                    <p className="text-sm text-red-500 mt-1">
                      {errors.patientId.message}
                    </p>
                  )}
                </div>

                <div>
                  <MultiSelectShadcn
                    value={watch("testReports")}
                    onChange={handleReportChange}
                  />
                  {errors.testReports && (
                    <p className="text-sm text-red-500 mt-1">
                      {errors.testReports.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="amount">Report Amount</Label>
                  <Input
                    id="amount"
                    {...register("amount")}
                    placeholder="Enter Report Amount"
                  />
                  {errors.amount && (
                    <p className="text-sm text-red-500 mt-1">
                      {errors.amount.message}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Right Section */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <Label className="block">Upload Report File’s (PDF/JPG)</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl h-48 flex items-center justify-center">
                  <label className="cursor-pointer flex flex-col items-center gap-2 text-gray-500">
                    <UploadCloud className="w-8 h-8" />
                    <span>Upload Report File’s</span>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      multiple
                      className="hidden"
                      onChange={handleFileChange}
                    />
                  </label>
                </div>
                {typeof errors.files?.message === "string" && (
                  <p className="text-sm text-red-500">{errors.files.message}</p>
                )}

                <div className="flex flex-wrap gap-2">
                  {selectedFiles.map((file, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1 border px-2 py-1 rounded-md text-sm bg-gray-100"
                    >
                      <FileText className="size-16 text-blue-500" />
                      <span>{file.name}</span>
                      <span className="text-xs text-gray-500">
                        ({(file.size / 1024).toFixed(0)} KB)
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-end mt-6">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              Send Doctor
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
