// components/UserCard.tsx
import React from "react";
import Image from "next/image";
import { FiCopy } from "react-icons/fi";
import logo from "@/assets/Logo.png"
import { UserCardProps } from "@/app/(dashboardLayout)/dashboard/admin/user-list/page";



const UserCard: React.FC<UserCardProps> = ({
  avatar,
  fullName,
  userId,
  businessName,
  email,
  phone,
  role,
  onViewDetails,
}) => {
  return (
    <div className="bg-white shadow-sm rounded-2xl p-5 border border-gray-100 flex flex-col space-y-4">
      {/* Top Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src={logo}
            alt={fullName}
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          <div>
            <h3 className="text-lg font-semibold">{fullName}</h3>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <span>{userId}</span>
              <FiCopy className="text-gray-400 cursor-pointer hover:text-gray-600" />
            </div>
          </div>
        </div>

        <button
          onClick={onViewDetails}
          className="px-4 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 transition"
        >
          View Details
        </button>
      </div>

      {/* Divider */}
      <div className="border-t border-dashed border-gray-200" />

      {/* User Info */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-gray-700">
        <p className="flex  items-center">
          <span className="font-medium  w-1/2 ">Business Name   </span> 
          <span className="items-start">: {businessName}</span>
        </p>
        <p className="flex  items-center">
          <span className="font-medium w-1/2">Email Address</span> <span className="line-clamp-1">: 123{email}</span>
        </p>
        <p className="flex  items-center">
          <span className="font-medium w-1/2">Phone Number</span> <span className="items-start">: {phone}</span>
        </p>
        <p className="flex  items-center">
          <span className="font-medium w-1/2">User Role</span> <span className="items-start">: {role}</span>
        </p>
      </div>
    </div>
  );
};

export default UserCard;
