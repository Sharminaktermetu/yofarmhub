"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { Card } from "@/components/atoms/card";
import { Input } from "@/components/atoms/input";
import { Button } from "@/components/atoms/button";
import { Camera, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Label } from "@/components/atoms/label";
import { diagnosticRoutes } from "@/constants/end-point";
import { useUpdateResourceMutation } from "@/redux/api/curd";
import { tagTypes } from "@/redux/tag-types";
import useToaster from "@/hooks/useToaster";

const formSchema = z.object({
  name: z.string().min(1, "Diagnostic name is required"),
  address: z.string().min(1, "Address is required"),
  diagnosticLogo: z.instanceof(File).optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function DiagnosticForm() {
  const showTost = useToaster();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      address: "",
    },
  });

  const [profileUpdate, { isLoading }] = useUpdateResourceMutation();

  const onSubmit = async (values: FormValues) => {
    const formData = new FormData();
    const { diagnosticLogo, ...rest } = values;

    // Append body data
    formData.append("bodyData", JSON.stringify(rest));

    // Append logo if selected
    if (selectedFile) {
      formData.append("diagnosticLogo", selectedFile);
    }

    try {
      const response = await profileUpdate({
        url: diagnosticRoutes.profile("4e3520d7-c957-486d-862a-2144d36bd360"), // your diagnostic ID
        tags: tagTypes.auth,
        payload: formData,
      }).unwrap();

      if (response.success === true) {
        showTost("success", response.message || "Updated successfully!");
      } else {
        showTost("error", response.message || "Update failed");
      }
    } catch (error) {
      showTost("error", "An error occurred while updating");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f6faff]">
      <Card className="w-full max-w-md rounded-xl shadow-sm p-6 relative">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
          {/* Logo */}
          <div className="relative w-20 h-20 mx-auto">
            <Image
              src={
                selectedFile
                  ? URL.createObjectURL(selectedFile)
                  : "/logo-placeholder.png"
              }
              alt="Diagnostic Logo"
              width={80}
              height={80}
              className="rounded-full object-cover bg-blue-100"
            />
            <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow">
              <label className="cursor-pointer">
                <Camera className="w-4 h-4 text-gray-600" />
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setSelectedFile(file);
                      form.setValue("diagnosticLogo", file);
                    }
                  }}
                />
              </label>
            </div>
          </div>

          {/* Name */}
          <div>
            <Label htmlFor="name">Diagnostic Name</Label>
            <Input
              id="name"
              placeholder="Enter name"
              {...form.register("name")}
            />
            {form.formState.errors.name && (
              <p className="text-red-500 text-xs mt-1">
                {form.formState.errors.name.message}
              </p>
            )}
          </div>

          {/* Location */}
          <div>
            <Label htmlFor="location">Diagnostic Location</Label>
            <Input
              id="address"
              placeholder="Enter address"
              {...form.register("address")}
            />
            {form.formState.errors.address && (
              <p className="text-red-500 text-xs mt-1">
                {form.formState.errors.address.message}
              </p>
            )}
          </div>

          <Button type="submit" disabled={isLoading} className="w-full mt-2">
            {isLoading ? "Updating..." : "Save"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
