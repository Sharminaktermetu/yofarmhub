"use client";

import React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/atoms/button";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/atoms/form";
import { Input } from "@/components/atoms/input";
import useToaster from "@/hooks/useToaster";
import { useCreateResourceMutation, useFetchResourceQuery } from "@/redux/api/curd";
import { tagTypes } from "@/redux/tag-types";
import { marketReportRoutes } from "@/constants/end-point";
import ItemCard from "@/components/common/Cards/ItemCard";

// ✅ Validation Schema
const itemSchema = z.object({
  productName: z.string().min(2, "Product name is required"),
  currentPrice: z
    .string()
    .regex(/^[0-9]+(\.[0-9]+)?$/, "Enter a valid number")
    .min(1, "Current price is required"),
  recentPrice: z
    .string()
    .regex(/^[0-9]+(\.[0-9]+)?$/, "Enter a valid number")
    .min(1, "Recent price is required"),
  changePercentage: z
    .string()
    .regex(/^[0-9]+(\.[0-9]+)?$/, "Enter a valid number")
    .min(1, "Change percentage is required"),
  currency: z.string().min(1, "Currency is required"),
  location: z.string().min(1, "Location is required"),
});

type ItemFormData = z.infer<typeof itemSchema>;

interface ItemFormProps {
  onSave: (item: ItemFormData) => void;
}

const ItemForm: React.FC<ItemFormProps> = ({ onSave }) => {
  const form = useForm<ItemFormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      productName: "",
      currentPrice: "", 
      recentPrice: "",
      changePercentage: "",
      location: "",
      currency: "",
    },
  });

  const showToast = useToaster();
  const [createItem] = useCreateResourceMutation();
  const { data: items } = useFetchResourceQuery({url: marketReportRoutes.get, tags: tagTypes.marketReport});
// ✅ Submit Handler
const onSubmit = async (data: ItemFormData) => {
  try {
    // Optional: send to backend
    // prepare payload with parsed numbers without mutating form data
    const payload = {
      ...data,
      currentPrice: parseFloat(data.currentPrice),
      recentPrice: parseFloat(data.recentPrice),
      changePercentage: parseFloat(data.changePercentage),
      location: data.location,
      currency: data.currency,
    };

    const response = await createItem({
      url: marketReportRoutes.create, // ✅ change to your actual endpoint
      tags: tagTypes.marketReport,
      payload,
    }).unwrap();
    console.log("✅ Item created successfully:", response);

    showToast("success", "Item saved successfully!");
  
    onSave(data);
    form.reset();
  } catch (error) {
    console.error("❌ Error creating item:", error);
    showToast("error", "Failed to save item!");
  }
};

  return (
    <div className="p-6 bg-white rounded-lg shadow-md mb-6">
      <h2 className="text-xl font-bold mb-4">Saved & Update Item's</h2>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit, (errors) => {
            console.log("❌ Validation failed:", errors);
          })}
          className="grid grid-cols-5 gap-6"
        >
          {/* Product Name */}
          <FormField
            control={form.control}
            name="productName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter product name"
                    {...field}
                    className="p-2 border rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Current Price */}
          <FormField
            control={form.control}
            name="currentPrice"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Current Price</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter current price"
                    {...field}
                    className="p-2 border rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Recent Price */}
          <FormField
            control={form.control}
            name="recentPrice"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Recent Price</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter recent price"
                    {...field}
                    className="p-2 border rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Change Percentage */}
          <FormField
            control={form.control}
            name="changePercentage"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Item Change Percentage</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter item change percentage"
                    {...field}
                    className="p-2 border rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Location */}
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Item Location</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter item location"
                    {...field}
                    className="p-2 border rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="currency"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Item Currency</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter item currency"
                    {...field}
                    className="p-2 border rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

                

          {/* Submit Button */}
          <div className="flex items-end">
            <Button
              type="submit"
              className="px-4 py-2 text-white rounded-md"
            >
              Save Item
            </Button>
          </div>
        </form>
      </Form>
     <div className="space-y-4 mt-6">
       {items?.data?.map((item, index) => (
         <ItemCard
              key={index}
              name={item.productName}
              currentPrice={item.currentPrice}
              recentPrice={item.recentPrice}
              growth={item.changePercentage}
              growthPositive={parseFloat(item.changePercentage) > 0}

            />
     
        ))}
     </div>
    </div>
  );
};

export default ItemForm;

