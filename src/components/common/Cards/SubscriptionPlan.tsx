"use client";

import React, { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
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
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/atoms/dialog";
import { Checkbox } from "@/components/atoms/checkbox";
import { Separator } from "@/components/atoms/separator";
import { PlusCircle, Check } from "lucide-react";
import useToaster from "@/hooks/useToaster";
import { useCreateResourceMutation } from "@/redux/api/curd";
import { tagTypes } from "@/redux/tag-types";
import { subscriptionRoutes } from "@/constants/end-point";

// ✅ Zod schema
const planSchema = z.object({
  name: z.string().min(3, "Plan name is required"),
  code: z.enum(["BASIC", "PRIME", "EXPRESS", "ENTERPRISE"]),
  billingCycle: z.enum(["MONTHLY", "YEARLY"]),
  price: z.coerce.number().positive("Enter a valid price"),
  description: z.string().min(10, "Description required"),
  features: z.array(z.string()).nonempty("Select at least one feature"),
});

type PlanFormData = z.infer<typeof planSchema>;

interface Feature {
  id: string;
  label: string;
  description?: string;
}

interface SubscriptionPlanFormProps {
  planName: string;
  code: "BASIC" | "PRIME" | "EXPRESS" | "ENTERPRISE";
  allFeatures: Feature[];
}

const SubscriptionPlan: React.FC<SubscriptionPlanFormProps> = ({
  planName,
  code,
  allFeatures,
}) => {
  const [open, setOpen] = useState(false);
  const showToast = useToaster();
  const [createPlan] = useCreateResourceMutation();

  const form = useForm<PlanFormData>({
    resolver: zodResolver(planSchema),
    defaultValues: {
      name: planName,
      code,
      billingCycle: "YEARLY",
      price: 100,
      description: "This is a valid description text.",
      features: [allFeatures[0]?.label || "Feature 1"], // ✅ first feature default
    },
  });

  const selected = form.watch("features");

  const toggleFeature = (id: string) => {
    const current = form.getValues("features");
    if (current.includes(id)) {
      const updated = current.filter((f) => f !== id);
      if (updated.length > 0) {
        form.setValue("features", updated as [string, ...string[]]);
      }
    } else {
      form.setValue("features", [...current, id] as [string, ...string[]]);
    }
  };

  const onSubmit = async (data: PlanFormData) => {
    console.log("clicked");
    console.log("✅ Form Data:", data);

    try {
      const payload = {
        ...data,
        isActive: true,
      };

      // Uncomment if API works
      const response = await createPlan({
        url: subscriptionRoutes.create,
        tags: tagTypes.subscriptionPlan,
        payload,
      }).unwrap();

      showToast("success", "Plan submitted successfully!");
      console.log("✅ Sent Payload:", payload);
      // console.log("✅ API Response:", response);

      form.reset();
    } catch (error: unknown) {
      console.error("❌ Plan create error:", error);
      showToast("error", "Failed to create plan!");
    }
  };

  return (
    <div className="p-6 rounded-lg w-full max-w-3xl bg-white space-y-6">
      {/* Header */}
      <div className="flex items-center justify-center">
        <Separator orientation="horizontal" className="w-1/4 border-dashed mr-2" />
        <h2 className="text-lg font-semibold text-[#2196F3]">{planName}</h2>
        <Separator orientation="horizontal" className="w-1/4 border-dashed ml-2" />
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(
            onSubmit,
            (errors) => {
              console.log("❌ Validation failed:", errors);
              showToast("error", "Please fill all required fields correctly!");
            }
          )}
          className="space-y-5"
        >
          {/* Plan Name */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Plan Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter plan name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Price */}
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Price</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="Enter plan price" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Billing Cycle */}
          <FormField
            control={form.control}
            name="billingCycle"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Billing Cycle</FormLabel>
                <FormControl>
                  <select
                    {...field}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none"
                  >
                    <option value="MONTHLY">Monthly</option>
                    <option value="YEARLY">Yearly</option>
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Description */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Description</FormLabel>
                <FormControl>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    rows={4}
                    placeholder="Enter plan description"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Features */}
          <FormField
            control={form.control}
            name="features"
            render={() => (
              <FormItem>
                <div className="flex justify-between items-center">
                  <FormLabel className="font-semibold">Features</FormLabel>
                  <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="flex gap-2 text-primary">
                        Add Features
                        <PlusCircle size={18} />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle>Select Features</DialogTitle>
                      </DialogHeader>

                      <div className="space-y-3 mt-3">
                        {allFeatures.map((feature) => (
                          <div key={feature.id} className="flex items-center space-x-3">
                            <Checkbox
                              id={feature.id}
                              checked={selected.includes(feature.label)}
                              onCheckedChange={() => toggleFeature(feature.label)}
                            />
                            <label htmlFor={feature.id} className="text-sm">
                              <strong>{feature.label}</strong>
                              {feature.description && (
                                <span className="text-gray-500 ml-1">
                                  — {feature.description}
                                </span>
                              )}
                            </label>
                          </div>
                        ))}
                      </div>

                      <DialogFooter>
                        <Button onClick={() => setOpen(false)}>Save</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Selected Features */}
                {selected.length > 0 && (
                  <div className="mt-4 p-3 border rounded-md bg-muted">
                    <h3 className="text-sm font-medium mb-2">Selected Features:</h3>
                    <ul className="ml-5 text-sm text-gray-700 space-y-2">
                      {selected.map((label) => (
                        <li key={label} className="flex items-start gap-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full border bg-green-500 text-white border-green-500">
                            <Check size={14} />
                          </span>
                          <span>{label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit */}
          <Button type="submit" className="w-full  text-white py-4 h-14">
            Submit Plan
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default SubscriptionPlan;
