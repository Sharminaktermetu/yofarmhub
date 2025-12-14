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
import { useRouter } from "next/navigation";
import useToaster from "@/hooks/useToaster";
import { useAppDispatch } from "@/redux/hooks";
import { useCreateResourceMutation } from "@/redux/api/curd";
import { authRoutes } from "@/constants/end-point";
import { tagTypes } from "@/redux/tag-types";
import { setAuth } from "@/redux/features/slice/authSlice";



const formSchema = z.object({
  email: z.string().email({ message: "Enter a valid email" }),
  password: z.string().min(6, "Minimum 6 characters"),
  fcmToken: z.string(),
 
});

const AdminLoginForm = () => {
  const showTost = useToaster();
  const navigate = useRouter();
  const dispatch = useAppDispatch();


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "md.israfil1014@gmail.com",
      password: "12345678",
      fcmToken: "123456"
      
    },
  });

  const [loginUser] = useCreateResourceMutation();

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
   
    try {
      const payload = { ...data };
     
      const response = await loginUser({
        url: authRoutes.login,
        tags: tagTypes.auth,
        payload,
        
      }).unwrap();
      

      // Store token and user in Redux
      dispatch(setAuth({ token: response.data.accessToken }));
      showTost("success", "Login successful!");
      navigate.push("/dashboard"); // Redirect
    } catch (error: unknown) {
      if (error instanceof Error) {
        showTost("error", error.message || "Login failed!");
      } else {
        showTost("error", "Login failed!");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-[#F9F9F9] px-8 py-10 shadow-lg rounded-xl w-full max-w-md">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Welcome back
          </h1>
        </div>


        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-bold">Your Email</FormLabel>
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
                  <FormLabel className="font-bold">Password</FormLabel>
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
              className="text-gray-500  flex justify-end w-full underline"
            >
              Forgot Password?
            </Link>
            <div className="col-span-1 md:col-span-2 ">
              <Button
                type="submit"
                className="w-full bg-primary mt-4 text-white py-4 px-6 h-14"
              >
               Admin Access
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};
export default AdminLoginForm;
