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
import { authRoutes } from "@/constants/end-point";
import { tagTypes } from "@/redux/tag-types";
import useToaster from "@/hooks/useToaster";
import { useUpdateResourceMutation } from "@/redux/api/curd";
import { useAppDispatch } from "@/hooks/redux-hooks";
import { setAuth } from "@/redux/features/slice/authSlice";


const formSchema = z
  .object({
    newPassword: z.string().min(6, "Minimum 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const SetNewpassword = () => {
  const showTost = useToaster();
  const dispatch = useAppDispatch();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const [updatePassword, { isLoading }] = useUpdateResourceMutation();

async function onSubmit(values: z.infer<typeof formSchema>) {
  try {
    const token = localStorage.getItem("token"); // or wherever you store it
    const apiKey = process.env.NEXT_PUBLIC_apiKey;    // or hardcode/test value

    const response = await fetch('http://31.97.228.78:5002/api/v1/auth/password/reset', {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `${token}`,
        "x-api-key": apiKey || "",
      },
      body: JSON.stringify({
        newPassword: values.newPassword, // ✅ adjust field name based on backend spec
      }),
    });

    const data = await response.json();
    console.log(data)

    if (!response.ok) {
      throw new Error(data.message || "Failed to update password");
    }

    showTost("success", "Password updated successfully!");

    if (data?.result?.accessToken) {
      dispatch(setAuth({ token: data.result.accessToken }));
    }
  } catch (error: any) {
    showTost("error", error.message || "Something went wrong");
  }
}



  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          {/* Password */}
          <FormField
            control={form.control}
            name="newPassword"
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
         
          <div className="col-span-1 md:col-span-2 ">
            <Button
              type="submit"
              className="w-full bg-primary mt-4 text-white py-4 px-6 h-14"
            >
              Submit code
            </Button>
            <p className="text-center text-sm mt-3">
              Couldn't get the code? {" "}
              <Link href="/signup" className="text-blue-600 underline">
                Resend Code
              </Link>
            </p>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default SetNewpassword;
