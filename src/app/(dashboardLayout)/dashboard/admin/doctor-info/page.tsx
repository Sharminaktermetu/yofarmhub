'use client'
import { Button } from "@/components/atoms/button"
import { ReusableTable, TableColumn } from "@/components/atoms/DataTable"
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/atoms/drawer"
import { useState } from "react"
import { User } from "../patient-info/page"
import { useDeleteResourceMutation, useFetchResourceQuery, useUpdateResourceMutation } from "@/redux/api/curd"
import useToaster from "@/hooks/useToaster"
import { doctorRoutes } from "@/constants/end-point"
import { tagTypes } from "@/redux/tag-types"





type DoctorData = {
  id: number
  name: string
  email: string
  phone: string
  bmdcId: string
  experience: string
  doctorId: string
  status: 'approved' | 'pending' // <-- Add this line
}







const sampleDoctors: DoctorData[] = [
  {
    id: 1,
    name: "Dr. Ayesha Khan",
    email: "ayesha.khan@example.com",
    phone: "+8801712345678",
    bmdcId: "BMDC-478512",
    experience: "2015-06-12",
    doctorId: "d-001",
    status: "approved",
  },
  {
    id: 2,
    name: "Dr. Tanvir Ahmed",
    email: "tanvir.ahmed@example.com",
    phone: "+8801612345678",
    bmdcId: "BMDC-874512",
    experience: "2018-09-20",
    doctorId: "d-001",
    status: "pending",
  },
  {
    id: 3,
    name: "Dr. Nusrat Jahan",
    email: "nusrat.jahan@example.com",
    phone: "+8801912345678",
    bmdcId: "BMDC-945781",
    experience: "2012-04-01",
    doctorId: "d-001",
    status: "approved",
  },
  {
    id: 4,
    name: "Dr. Mahmud Hasan",
    email: "mahmud.hasan@example.com",
    phone: "+8801556781234",
    bmdcId: "BMDC-665422",
    experience: "2020-11-15",
    doctorId: "d-001",
    status: "pending",
  },
  {
    id: 5,
    name: "Dr. Farhana Islam",
    email: "farhana.islam@example.com",
    phone: "+8801812349876",
    bmdcId: "BMDC-998877",
    experience: "2017-02-28",
    doctorId: "d-001",
    status: "approved",
  },
]


const doctorColumns: TableColumn<DoctorData>[] = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "doctorId", label: "Doctor ID" },
  { key: "phone", label: "Phone" },
  { key: "bmdcId", label: "BMDC ID" },
  { key: "experience", label: "Experience" },
];





export default function ExamplePage() {

  const { data: doctorsData, isLoading: isBookingLoading } = useFetchResourceQuery({
        url: doctorRoutes.get,
        tags: tagTypes.doctor
    });
    const doctorData =doctorsData?.result?.doctorInfo
    const [deleteBooking] = useDeleteResourceMutation();
    const [updateBooking] = useUpdateResourceMutation();
    const showToast = useToaster();
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)



  const handleDetailsClick = (user: User) => {
    setSelectedUser(user)
    setDrawerOpen(true)
  }


  return (
    <div className="p-6">
      <div className="flex justify-between">
        <h2 className="text-lg font-semibold mb-4">User List</h2>
        <div className="flex justify-between gap-4">
          <Button >
            Approved Doctors
          </Button>
          <Button >
            Request Doctors
          </Button>
          <Button >
            All
          </Button>
        </div>
      </div>

      <ReusableTable
        data={sampleDoctors}
        columns={doctorColumns}
        onDetailsClick={handleDetailsClick}
      />

      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerTrigger asChild />
        <DrawerContent className="h-full max-w-md ml-auto overflow-y-auto p-4">
          {/* {doctorData && (
            <div>
              <h2 className="text-lg font-semibold">User Details</h2>
              <p>Name: {doctorData.name}</p>
              <p>Email: {doctorData.email}</p>

              <div className="mt-4 flex gap-2">
                <Button>Back To List</Button>
                <Button variant="destructive">Permanently Delete</Button>
              </div>
            </div>
          )} */}
        </DrawerContent>
      </Drawer>
    </div>
  )
}
