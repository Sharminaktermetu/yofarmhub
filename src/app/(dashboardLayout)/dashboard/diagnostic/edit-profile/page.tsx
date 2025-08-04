"use client";

import { useForm } from "react-hook-form";
import { Card, CardContent } from "@/components/atoms/card";
import { Input } from "@/components/atoms/input";
import { Button } from "@/components/atoms/button";
import { CheckCircle2, Camera } from "lucide-react";
import Image from "next/image";
import { Label } from "@/components/atoms/label";

type FormValues = {
  name: string;
  location: string;
};

export default function DiagnosticForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    console.log("Submitted:", data);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f6faff]">
      <Card className="w-full max-w-md rounded-xl shadow-sm p-6 relative">
        {isSubmitSuccessful && (
          <div className="absolute top-4 right-4 flex items-center gap-1 text-green-600 font-medium">
            Save <CheckCircle2 className="w-4 h-4" />
          </div>
        )}

        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <Image
              src="/logo-placeholder.png" // replace with your logo or avatar
              alt="Diagnostic Logo"
              width={80}
              height={80}
              className="rounded-full object-cover bg-blue-100"
            />
            <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow">
              <Camera className="w-4 h-4 text-gray-600" />
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="w-full mt-4 space-y-4">
            <div>
              <Label htmlFor="name">Diagnostic Name</Label>
              <Input
                id="name"
                placeholder="Enter name"
                {...register("name", { required: "Diagnostic name is required" })}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="location">Diagnostic Location</Label>
              <Input
                id="location"
                placeholder="Enter location"
                {...register("location", { required: "Location is required" })}
              />
              {errors.location && (
                <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full mt-2">
              Save
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
