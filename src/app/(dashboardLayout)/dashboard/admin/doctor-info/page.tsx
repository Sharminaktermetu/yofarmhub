"use client";

import { useState } from "react";

import { Button } from "@/components/atoms/button";
import { ReusableTable, TableColumn } from "@/components/atoms/DataTable";
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
} from "@/components/atoms/drawer";
import { useDeleteResourceMutation, useFetchResourceQuery } from "@/redux/api/curd";
import { doctorRoutes } from "@/constants/end-point";
import { tagTypes } from "@/redux/tag-types";
import Image from "next/image";
import useToaster from "@/hooks/useToaster";

export type DoctorRaw = {
  id: string;
  username: string;
  email: string;
  uniqueId: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  avatar?: string;
  doctor: {
    BMDC_No: string;
    experience: string;
    address: string;
    gender: string;
    applyDate: string;
    designation: string;
    specialist: string;
    totalPatient: number;
    appointmentDaysTime?: string;
    appointmentAmount?: string | number;
    doctorStatus?: string;
    hospitalName?: string;
  };
};

export type Doctor = {
  id: string;
  username: string;
  email: string;
  uniqueId: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  avatar: string;
  BMDC_No: string;
  experience: string;
  address: string;
  gender: string;
  applyDate: string;
  designation: string;
  specialist: string;
  totalPatient: number;
  appointmentDaysTime?: string;
  appointmentAmount?: string | number;
  doctorStatus?: string;
  hospitalName?: string;
};

const columns: TableColumn<Doctor>[] = [
  { key: "username", label: "Doctor Name" },
  { key: "uniqueId", label: "Doctor ID" },
  { key: "BMDC_No", label: "BMDC ID" },
  { key: "email", label: "Email Address" },
  { key: "phoneNumber", label: "Phone Number" },
  { key: "dateOfBirth", label: "Date of Birth" },
  { key: "experience", label: "Experience" },
];

export default function TableWithDrawer() {
  const [selectedUser, setSelectedUser] = useState<Doctor | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const showTost = useToaster();

  const { data: doctor, isLoading: isDoctorLoading } = useFetchResourceQuery({
    url: doctorRoutes.get,
    tags: tagTypes.doctor,
  });

  const doctorDataRaw: DoctorRaw[] = doctor?.result?.doctorInfo || [];


  // flatten nested doctor info to top-level
  const flattenDoctors: Doctor[] = doctorDataRaw.map((d) => ({
    id: d.id,
    username: d.username,
    email: d.email,
    uniqueId: d.uniqueId,
    phoneNumber: d.phoneNumber,
    dateOfBirth: d.dateOfBirth,
    avatar: d.avatar || "/default-avatar.png",
    BMDC_No: d.doctor.BMDC_No,
    experience: d.doctor.experience,
    address: d.doctor.address,
    gender: d.doctor.gender,
    applyDate: d.doctor.applyDate,
    designation: d.doctor.designation,
    specialist: d.doctor.specialist,
    totalPatient: d.doctor.totalPatient,
    appointmentDaysTime: d.doctor.appointmentDaysTime,
    appointmentAmount: d.doctor.appointmentAmount,
    doctorStatus: d.doctor.doctorStatus,
    hospitalName: d.doctor.hospitalName,
  }));

  const handleDetailsClick = (user: Doctor) => {
    setSelectedUser(user);
    setDrawerOpen(true);
  };


   const [deleteDoctor] = useDeleteResourceMutation();
  const handleDelete = async (id: string) => {
    const response = await deleteDoctor({
      url: doctorRoutes.deleteById(id),
      tags: tagTypes.doctor,
    }).unwrap();
    if (response.success === true) {
      showTost("success", "Doctor deleted successfully!");
    } else {
      // Handle error case
      showTost("error", response.message);
    }
  };

  return (
    <div className="p-4">
      <div className="flex gap-2 justify-end my-3">
        {/*  2 button  */}
        <Button
          className="bg-primary rounded-full text-white"
          size="sm"
          onClick={() => {}}
        >
          Approved Doctors
        </Button>
        <Button
          className="rounded-full text-primary border border-primary"
          variant="outline"
          size="sm"
          onClick={() => {}}
        >
          Request Doctors
        </Button>
      </div>

      <ReusableTable
        data={flattenDoctors}
        columns={columns}
        onDetailsClick={handleDetailsClick}
        currentPage={1}
        pageSize={10}
        totalItems={flattenDoctors.length}
        onPageChange={(page) => console.log("Page changed to:", page)}
        isLoading={isDoctorLoading}
      />

    <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
  <DrawerTrigger asChild />
  <DrawerContent className="max-w-lg ml-auto p-6 flex flex-col h-[100vh]">
    {selectedUser && (
      <div className="flex flex-col h-full">
        <h2 className="text-lg mb-4">Doctor Details</h2>

        {/* Scrollable area */}
        <div className="flex-1 overflow-y-auto pr-2">
          <Image
            src={selectedUser.avatar}
            alt="Doctor Logo"
            width={80}
            height={80}
            className="rounded-full object-cover mb-4"
          />

          <div className="grid grid-cols-2 gap-y-2">
            <p>Doctor Name:</p>
            <p>{selectedUser.username}</p>
            <p>Doctor ID:</p>
            <p>{selectedUser.uniqueId}</p>
            <p>BMDC ID:</p>
            <p>{selectedUser.BMDC_No}</p>
            <p>Email Address:</p>
            <p>{selectedUser.email}</p>
            <p>Phone Number:</p>
            <p>{selectedUser.phoneNumber}</p>
            <p>Address:</p>
            <p>{selectedUser.address}</p>
            <p>Gender:</p>
            <p>{selectedUser.gender}</p>
            <p>Apply Date:</p>
            <p>{selectedUser.applyDate}</p>
            <p>Designation:</p>
            <p>{selectedUser.designation}</p>
            <p>Specialist:</p>
            <p>{selectedUser.specialist}</p>
            <p>Total Patient:</p>
            <p>{selectedUser.totalPatient}</p>
            <p>Experience:</p>
            <p>{selectedUser.experience} Years</p>
            <p>Hospital Name:</p>
            <p>{selectedUser.hospitalName}</p>
            <p>Appointment Days & Time:</p>
            <p>{selectedUser.appointmentDaysTime}</p>
            <p>Appointment Amount:</p>
            <p>{selectedUser.appointmentAmount}</p>
            <p>Doctor Status:</p>
            <p>{selectedUser.doctorStatus}</p>
          </div>
        </div>

        {/* Fixed footer */}
       
        <div className="flex gap-2 justify-end mt-6">
        {/*  2 button  */}
         <Button
          variant="outline"
          
          onClick={() => setDrawerOpen(false)}
          className="rounded-md  border px-4 py-6"
        >
          Back to List
        </Button>
        <Button
          className="rounded-md text-white border bg-red-500 px-4 py-6"
          variant="outline"

          onClick={() => handleDelete(selectedUser.id)}
        >
         Permanently Delete
        </Button>
      </div>
      </div>
    )}
  </DrawerContent>
</Drawer>


    </div>
  );
}
