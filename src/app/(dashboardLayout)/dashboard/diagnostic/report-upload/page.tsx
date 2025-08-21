"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/atoms/input";
import { Button } from "@/components/atoms/button";
import { Label } from "@/components/atoms/label";
import { Card, CardContent } from "@/components/atoms/card";
import { UploadCloud, FileText, X } from "lucide-react";
import { MultiSelectShadcn } from "@/components/atoms/MultiSelect";
import {
  useCreateResourceMutation,
  useFetchResourceQuery,
} from "@/redux/api/curd";
import {
  diagnosticRoutes,
  doctorRoutes,
  patientRoutes,
} from "@/constants/end-point";
import { tagTypes } from "@/redux/tag-types";
import useToaster from "@/hooks/useToaster";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/atoms/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/atoms/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/atoms/command";

const formSchema = z.object({
  doctorId: z.string().min(1, "Doctor ID is required"),
  patientId: z.string().min(1, "Patient ID is required"),
  amount: z.number(),
  testReport: z.array(z.string()).min(0, "Select at least one test"),
  reportFile: z
    .array(z.instanceof(File))
    .min(1, "At least one file is required"),
});

type FormValues = z.infer<typeof formSchema>;

export default function ReportUploadForm() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [createReport] = useCreateResourceMutation();
  const [open, setOpen] = useState(false);
  const [doctorOpen, setDoctorOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchDoctor, setSearchDoctor] = useState("");

  const { data: doctors, isLoading: isDoctorLoading } = useFetchResourceQuery({
    url: doctorRoutes.get,
  });

  const { data: patients, isLoading: isPatientLoading } = useFetchResourceQuery(
    {
      url: patientRoutes.get,
    }
  );

  const doctor = doctors?.result?.doctorInfo || [];
  const patientIds = patients?.result?.users || [];

  const filteredDoctors = doctor.filter(
    (p: any) =>
      p.username?.toLowerCase().includes(searchDoctor.toLowerCase()) ||
      p.uniqueId?.toLowerCase().includes(searchDoctor.toLowerCase())
  );

  const filteredPatients = (patientIds || []).filter(
    (p: any) =>
      (p.username && p.username.toLowerCase().includes(searchValue)) ||
      (p.uniqueId && p.uniqueId.toString().includes(searchValue))
  );

  const showToast = useToaster();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      doctorId: "",
      patientId: "",

      testReport: [],
      reportFile: [],
    },
  });

  interface RemoveFileHandler {
    (index: number): void;
  }

  const handleRemoveFile: RemoveFileHandler = (index) => {
    setSelectedFiles((prev: File[]) => prev.filter((_, i) => i !== index));
  };

  async function onSubmit(values: FormValues) {
    const formData = new FormData();
    const { patientId, doctorId, testReport, amount, reportFile } = values;
    formData.append(
      "bodyData",
      JSON.stringify({ patientId, doctorId, testReport, amount })
    );

    (reportFile || []).forEach((file) => formData.append("reportFile", file));

    try {
      const response = await createReport({
        url: diagnosticRoutes.reportCreate,
        payload: formData,
        
      }).unwrap();

      if (!response.status) {
        showToast("error", response.message || "Upload failed");
      } 
      if (response.status) {
  showToast("success", response.message || "Upload successful!");
  form.reset({
    doctorId: "",
    patientId: "",
    amount: undefined,
    testReport: [],
    reportFile: [],
  });
  setSelectedFiles([]);
  setSearchDoctor("");   // clear doctor search text
  setSearchValue("");    // clear patient search text
}

    } catch (error) {
      console.error(error);
      showToast("error", "Upload error");
    }
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xl font-semibold mb-6">Report’s Upload</h2>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Left Section */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <FormField
                  control={form.control}
                  name="doctorId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Doctor ID</FormLabel>
                      <Popover open={doctorOpen} onOpenChange={setDoctorOpen}>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Input
                              value={searchDoctor} // show search text instead of field.value
                              className="text-left"
                              placeholder="Search doctor..."
                              onFocus={() => setDoctorOpen(true)}
                              onChange={(e) => setSearchDoctor(e.target.value)}
                            />
                          </FormControl>
                        </PopoverTrigger>

                        <PopoverContent className="w-[300px] p-0">
                          <Command>
                            <CommandInput
                              value={searchDoctor}
                              onValueChange={setSearchDoctor}
                              placeholder="Type unique ID..."
                            />
                            <CommandEmpty>No doctor found.</CommandEmpty>
                            <CommandGroup>
                              {filteredDoctors.map((doctor: any) => (
                                <CommandItem
                                  key={doctor.id}
                                  onSelect={() => {
                                    // store actual doctor.id in form field for backend
                                    field.onChange(doctor.id);

                                    // set input display text to uniqueId
                                    setSearchDoctor(doctor.uniqueId);

                                    setDoctorOpen(false);
                                  }}
                                >
                                  {doctor.username} ({doctor.uniqueId})
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </Command>
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="patientId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Patient ID</FormLabel>
                      <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Input
                              value={searchValue || field.value} // show search text, fallback to stored id
                              className="text-left"
                              placeholder="Search patient..."
                              onFocus={() => setOpen(true)}
                              onChange={(e) => setSearchValue(e.target.value)}
                            />
                          </FormControl>
                        </PopoverTrigger>

                        <PopoverContent className="w-[300px] p-0">
                          <Command>
                            <CommandInput
                              value={searchValue}
                              onValueChange={setSearchValue}
                              placeholder="Type to search..."
                            />
                            <CommandEmpty>No patient found.</CommandEmpty>
                            <CommandGroup>
                              {filteredPatients.map((patient: any) => (
                                <CommandItem
                                  key={patient.id}
                                  onSelect={() => {
                                    // store actual patient.id for backend
                                    field.onChange(patient.id);

                                    // set search text in input
                                    setSearchValue(patient.uniqueId);

                                    setOpen(false);
                                  }}
                                >
                                  {patient.username} ({patient.uniqueId})
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </Command>
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* <FormField
                  control={form.control}
                  name="patientId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Patient ID</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter Patient ID" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />  */}

                <FormField
                  control={form.control}
                  name="testReport"
                  render={() => (
                    <FormItem>
                      <FormControl>
                        <MultiSelectShadcn
                          value={form.watch("testReport")}
                          onChange={(value) =>
                            form.setValue("testReport", value)
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Report Amount</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Enter Report Amount"
                          {...field}
                          onChange={(e) =>
                            field.onChange(Number(e.target.value))
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Right Section */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <FormField
                  control={form.control}
                  name="reportFile"
                  render={() => (
                    <FormItem>
                      <FormLabel>Upload Report File’s (PDF/JPG)</FormLabel>
                      <FormControl>
                        <label className="cursor-pointer flex  items-center gap-2 text-gray-500 border-2 border-dashed border-gray-300 rounded-xl h-48 justify-center">
                          <UploadCloud className="w-8 h-8" />
                          <span>Upload Report File’s</span>
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            multiple
                            className="hidden"
                            onChange={(e) => {
                              const files = e.target.files;
                              if (!files) return;
                              const arr = Array.from(files);
                              setSelectedFiles(arr);
                              form.setValue("reportFile", arr, {
                                shouldValidate: true,
                                shouldDirty: true,
                              });
                            }}
                          />
                        </label>
                      </FormControl>
                      <FormMessage />
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedFiles.map((file, idx) => (
                          <div
                            key={idx}
                            className="relative flex items-center gap-2 border px-2 py-1 rounded-md text-sm bg-gray-100 pr-6"
                          >
                            {/* File icon */}
                            <FileText className="size-12 text-blue-500" />

                            {/* File name & size */}
                            <div className="flex flex-col">
                              <span className="truncate max-w-[150px]">
                                {file.name}
                              </span>
                              <span className="text-xs text-gray-500">
                                ({(file.size / 1024).toFixed(0)} KB)
                              </span>
                            </div>

                            {/* Remove button */}
                            <button
                              onClick={() => handleRemoveFile(idx)}
                              className="absolute -top-1 -right-1 bg-blue-400 hover:bg-blue-400 text-white rounded-full p-[2px]"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <div className="col-span-1 md:col-span-2 flex justify-end mt-6">
              <Button
                type="submit"
                className="bg-blue-500 w-2xl font-medium py-5 px-12"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? "Submitting..." : "Send Doctor"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
