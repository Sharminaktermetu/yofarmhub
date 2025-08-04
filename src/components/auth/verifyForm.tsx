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
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../atoms/input-otp";
import { useState } from "react";
import SetNewpassword from "./SetNewpassword";

const formSchema = z.object({
  code: z.string().min(6, "Minimum 6 characters"),
});

export function VerifyForm() {
 const [newPass, setNewPass] = useState(false);


  const forms = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    if (values.code) {
      setNewPass(true)
    }
  }

  return (
    <div className="max-w-md mx-auto">
        {!newPass ? (
      <Form {...forms}>
        <form onSubmit={forms.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={forms.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <InputOTP maxLength={6} {...field}>
                    <InputOTPGroup className="flex lg:gap-5 gap-2 ml-5">
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                     
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button className="w-full bg-primary text-white" type="submit">
            Submit Code
          </Button>
          
        </form>
      </Form>
       ): (
        <SetNewpassword />
      )}
    </div>
  );
}
