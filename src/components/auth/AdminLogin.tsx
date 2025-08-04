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
  phoneNumber: z.string(),
  fcmToken: z.string(),
  type: z.string(),
});

const AdminLoginForm = () => {
  const showTost = useToaster();
  const navigate = useRouter();
  const dispatch = useAppDispatch();


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      phoneNumber: "+8801755876658",
      fcmToken:
        "fhO53Tk6TimNODXwNHX4eZ:APA91bERGsJcgcte5pkPNH5tZxjZKWSmss235NlcDVac75mUlmuley1i7t61t0coaSCyMHpDcKA_s2DWT1ZuR0rM-anmJdsg4y4JmPIm9jxlwoCUwtgX5U",
      type: "email",
    },
  });

  const [loginUser, { isLoading }] = useCreateResourceMutation();

  const onSubmit = async (data: any) => {
    try {
      const payload = { ...data };
      const response = await loginUser({
        url: authRoutes.login,
        tags: tagTypes.auth,
        payload,
        
      }).unwrap();

      // Store token and user in Redux
      dispatch(setAuth({ token: response.result.accessToken, user: response.result.role }));
      showTost("success", "Login successful!");
      navigate.push("/dashboard"); // Redirect
    } catch (error: any) {
      showTost("error", error.data?.message || "Login failed!");
    }
  };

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
                GO to Dashboard
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};
export default AdminLoginForm;
