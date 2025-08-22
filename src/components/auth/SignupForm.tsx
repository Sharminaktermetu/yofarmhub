"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useState } from "react";
import { Button } from "@/components/atoms/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/atoms/form";
import { Input } from "@/components/atoms/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/atoms/select";
import Link from "next/link";

import { authRoutes } from "@/constants/end-point";
import { tagTypes } from "@/redux/tag-types";
import useToaster from "@/hooks/useToaster";
import { useAppDispatch } from "@/hooks/redux-hooks";
import { setAuth } from "@/redux/features/slice/authSlice";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Camera } from "lucide-react";
import { useCreateResourceMutation } from "@/redux/api/curd";

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 50 }, (_, i) => `${currentYear - i}`);

const formSchema = z
  .object({
    diagnosticLogo: z.instanceof(File).refine((file) => file.size < 5 * 1024 * 1024, {
      message: "File size must be less than 5MB",
    }),
    ownerName: z.string().min(1, "Owner name is required"),
    name: z.string().min(1, "Diagnostic name is required"),
    email: z.string().email({ message: "Enter a valid email" }),
    phoneNumber: z.string().min(6, "Enter a valid phone"),
    tradeLicense: z.string().min(1, "Trade License is required"),
    address: z.string().min(1, "Address is required"),
    dateOfBirth: z.string().min(1, "DOB is required"),
    type: z.string().min(1, "Type is required"),
    password: z.string().min(6, "Minimum 6 characters"),
    confirmPassword: z.string(),
 
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const SignupForm = () => {
   const showTost = useToaster();
      const navigate = useRouter();
    const dispatch = useAppDispatch();
    
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phoneNumber: "",
      ownerName: "",
      email: "",
      tradeLicense: "",
      dateOfBirth: "1990-03-15T00:00:00.000Z",
      type: "",
      password: "",
      confirmPassword: "",
      address: "",
    },
  });


const [createUser, { isLoading }] = useCreateResourceMutation();

async function onSubmit(values: z.infer<typeof formSchema>) {
  console.log('clicked')
   const formData = new FormData();
  const {dateOfBirth, ...rest } = values;

  const isoDate = new Date(`${dateOfBirth}-01-01T00:00:00.000Z`).toISOString();

  // Append bodyData with ISO date
  formData.append("bodyData", JSON.stringify({ ...rest, dateOfBirth: isoDate }));

  // Append remaining data as JSON string


  // Append file if selected
  if (selectedFile) {
    formData.append("diagnosticLogo", selectedFile);
  }

  try {
     
    const response = await createUser({
      url: authRoutes.diagnosticForm,
      payload: formData,
      tags: tagTypes.diagnostic,
    }).unwrap();
    console.log(response)
   if (response.status !== true) {
      showTost("error", response.message || "Registration failed");
    } else {
showTost("success", response.message || "Registration successful!");
    }

   
    // Store token and user in Redux
    dispatch(setAuth({
      token: response.result.accessToken,
      
    }));

  
    navigate.push("/dashboard"); // Or your target route

  } catch (error: unknown) {
    console.error("Error creating user:", error);
    showTost("error",  "User creation failed!");
  }
}



  return (
    <div className="min-h-screen flex items-center justify-center">
      {isLoading && (
        <div className="fixed inset-0 bg-gray-100 bg-opacity-50 flex items-center justify-center z-50">
          <div className="loader"></div>
        </div>
      )}
      <div className="bg-[#F5F5F5] px-8 py-10 shadow-lg rounded-xl w-full max-w-2xl">
        <div className="text-center mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Create your Diagnostic Account
          </h1>
        </div>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            
          >
            {/* Logo */}
        
        {/* Logo */}
<FormField
  control={form.control}
  name="diagnosticLogo"
  render={({ field }) => (
    <FormItem>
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
                  field.onChange(file); // ✅ connects file input to RHF
                }
              }}
            />
          </label>
        </div>
      </div>
      {/* Show error */}
      <FormMessage />
    </FormItem>
  )}
/>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
                     {/* Owner Name */}
            <FormField
              control={form.control}
              name="ownerName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Diagnostic Owner Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Owner Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Diagnostic Name */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Diagnostic Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Diagnostic Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your Email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Phone */}
<FormField
  control={form.control}
  name="phoneNumber"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Phone Number</FormLabel>
      <FormControl>
        <div className="flex">
          
          <Input
            placeholder="Enter your Phone"
            {...field}
            className="rounded-l-none"
            value={field.value?.startsWith("+88") ? field.value : `+88${field.value || ""}`}
            onChange={(e) => {
              const value = e.target.value;
              // Ensure +88 is always there
              field.onChange(value.startsWith("+88") ? value : `+88${value}`);
            }}
          />
        </div>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>


            {/* Trade License */}
            <FormField
              control={form.control}
              name="tradeLicense"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Trade License</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Diagnostic License" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Address */}
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Address</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Diagnostic Address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Year */}
            <FormField
              control={form.control}
              name="dateOfBirth"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Established Year</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Year" />
                      </SelectTrigger>
                      <SelectContent>
                        {years.map((year) => (
                          <SelectItem key={year} value={year}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Type */}
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Type" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Password */}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Create a password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Confirm Password */}
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Confirm password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

         

            <div className="col-span-1 md:col-span-2 mt-4">
              <Button
                type="submit"
                className="w-full bg-primary text-white py-4 px-6 h-14"
              >
                Create Account
              </Button>
              <p className="text-center text-sm mt-3">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-600 hover:underline">
                  Login
                </Link>
              </p>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default SignupForm;
