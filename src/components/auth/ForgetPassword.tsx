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
import { useState } from "react";

import { VerifyForm } from "./verifyForm";
import { tagTypes } from "@/redux/tag-types";
import { authRoutes } from "@/constants/end-point";
import { useCreateResourceMutation } from "@/redux/api/curd";
import { useAppDispatch } from "@/hooks/redux-hooks";
import { setAuth } from "@/redux/features/slice/authSlice";
import useToaster from "@/hooks/useToaster";

const formSchema = z.object({
  identify: z.string().email({ message: "Enter a valid email" }),
  otpType: z.enum([
    "EMAIL_VERIFICATION",
    "PHONE_VERIFICATION",
    "PASSWORD_RESET",
  ]),
  deliveryType: z.enum(["email", "sms"]),
});

const ForgetPassForm = () => {
  const [showCodeSend, setShowCodeSend] = useState(false);
  const dispatch = useAppDispatch();
  const showTost = useToaster();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      identify: "",
      otpType: "EMAIL_VERIFICATION", //EMAIL_VERIFICATION PHONE_VERIFICATION PASSWORD_RESET
      deliveryType: "email",
    },
  });
  const [forgetPassword] = useCreateResourceMutation();

async function onSubmit(values: z.infer<typeof formSchema>) {
  const payload = { ...values };

  try {
    const response = await forgetPassword({
      url: authRoutes.forgot_password,
      tags: tagTypes.auth,
      payload,
    }).unwrap();

    

    if (response.success) {
      showTost("success", "Code sent successfully!");
      setShowCodeSend(true);
    } else {
      showTost("error", response?.data?.message || "Something went wrong!");
    }

  } catch (error: any) {
    console.error(error, "API error");
    showTost("error", error?.data?.message || "Something went wrong!");
  }
}


  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-[#F5F5F5] px-8 py-10 shadow-lg rounded-xl w-full max-w-lg mx-auto" >
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Forget Page
          </h1>
        </div>
        {!showCodeSend ? (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              {/* Email */}
              <FormField
                control={form.control}
                name="identify"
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

              <div className="col-span-1 md:col-span-2 ">
                <Button
                  type="submit"
                  className="w-full bg-primary mt-4 text-white py-4 px-6 h-14"
                >
                  Send Code
                </Button>
                <p className="text-center text-sm mt-3">
                  Back to?{" "}
                  <Link href="/login" className="text-blue-600 underline">
                    Login
                  </Link>
                </p>
              </div>
            </form>
          </Form>
        ) : (
          <VerifyForm />
        )}
      </div>
    </div>
  );
};
export default ForgetPassForm;
