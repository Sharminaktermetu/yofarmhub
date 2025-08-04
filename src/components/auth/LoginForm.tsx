"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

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

import Link from "next/link";


const formSchema = z.object({
  diagonistId: z.string().min(1, "Diagnostic id is required"),
  email: z.string().email({ message: "Enter a valid email" }),

  license: z.string().min(1, "License is required"),

  password: z.string().min(8, "Minimum 8 characters"),
});

const LoginForm = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      diagonistId: "",
      email: "",

      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-[#F5F5F5] px-8 py-10 shadow-lg rounded-xl w-full max-w-2xl">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Welcome back
          </h1>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            {/* id */}
          
            <FormField
              control={form.control}
              name="diagonistId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Diagnostic ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your id" {...field} />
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

            {/* Password */}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Enter your password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Link
              href="/forgetpassword"
              className="text-blue-600  flex justify-end w-full"
            >
              Forgot Password
            </Link>
            <div className="col-span-1 md:col-span-2 ">
              <Button
                type="submit"
                className="w-full bg-primary mt-4 text-white py-4 px-6 h-14"
              >
                Login Account
              </Button>
              <p className="text-center text-sm mt-3">
                You don’t have an account?{" "}
                <Link href="/signup" className="text-blue-600 underline">
                  Sign Up
                </Link>
              </p>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};
export default LoginForm;
