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
  FormMessage,
} from "@/components/atoms/form";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../atoms/input-otp";
import { useState } from "react";
import SetNewpassword from "./SetNewpassword";
import { useCreateResourceMutation } from "@/redux/api/curd";
import { authRoutes } from "@/constants/end-point";
import { tagTypes } from "@/redux/tag-types";
import { useAppDispatch } from "@/hooks/redux-hooks";
import useToaster from "@/hooks/useToaster";
import { setAuth } from "@/redux/features/slice/authSlice";

const formSchema = z.object({
  otpCode: z.string().min(4, "Minimum 4 characters"),
});

export function VerifyForm() {
  const [newPass, setNewPass] = useState(false);
  const dispatch = useAppDispatch();
  const showTost = useToaster();

  const forms = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      otpCode: "",
    },
  });
  const [forgetPassword] = useCreateResourceMutation();
  async function onSubmit(values: z.infer<typeof formSchema>) {
    const payload = { ...values };
    const response = await forgetPassword({
      url: authRoutes.verify_otp,
      tags: tagTypes.auth,
      payload,
    }).unwrap();
    if (response.success === true) {
      showTost("success", "Code sent successfully!");
      setNewPass(true);
    } else {
      // Handle error case
      showTost("error", response.message);
    }
    dispatch(setAuth({ token: response.result.accessToken }));
  }

  return (
    <div className="max-w-md mx-auto">
      {!newPass ? (
        <Form {...forms}>
          <form onSubmit={forms.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={forms.control}
              name="otpCode"
              render={({ field }) => (
                <FormItem className=" flex lg:gap-5 gap-2 ml-5 items-center justify-center ">
                  <FormControl>
                    <InputOTP maxLength={6} {...field}>
                      <InputOTPGroup className=" flex lg:gap-5 gap-2">
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

           
            <Button
              type="submit"
              className="w-full bg-primary mt-4 text-white py-4 px-6 h-12"
            >
               Submit Code
            </Button>
          </form>
        </Form>
      ) : (
        <SetNewpassword />
      )}
    </div>
  );
}
