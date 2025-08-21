'use client'

import { useState } from 'react'

import { Button } from '@/components/atoms/button'
import { ReusableTable, TableColumn } from '@/components/atoms/DataTable'
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/atoms/drawer'
import { useFetchResourceQuery } from '@/redux/api/curd'
import { doctorRoutes } from '@/constants/end-point'
import { tagTypes } from '@/redux/tag-types'

export type DoctorRaw = {
  id: string // API returns string ids (UUID)
  username: string
  email: string
  uniqueId: string
  phoneNumber?: string
  dateOfBirth?: string
  doctor: {
    BMDC_No: string
    experience: string
  }
}

// Flattened type with BMDC_No and experience on top level
export type Doctor = Omit<DoctorRaw, 'doctor'> & {
  BMDC_No: string
  experience: string
}

const columns: TableColumn<Doctor>[] = [
  { key: 'username', label: 'Doctor Name' },
  { key: 'uniqueId', label: 'Doctor ID' },
  { key: 'BMDC_No', label: 'BMDC ID' },
  { key: 'email', label: 'Email Address' },
  { key: 'phoneNumber', label: 'Phone Number' },
  { key: 'dateOfBirth', label: 'Date of Birth' },
  { key: 'experience', label: 'Experience' },
]

export default function TableWithDrawer() {
  const [selectedUser, setSelectedUser] = useState<Doctor | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const { data: doctor, isLoading: isDoctorLoading } = useFetchResourceQuery({
    url: doctorRoutes.get,
    tags: tagTypes.doctor,
  })

  const doctorDataRaw: DoctorRaw[] = doctor?.result?.doctorInfo || []

  // flatten nested doctor info to top-level
  const flattenDoctors: Doctor[] = doctorDataRaw.map((d) => ({
    ...d,
    BMDC_No: d.doctor.BMDC_No,
    experience: d.doctor.experience,
  }))

  const handleDetailsClick = (user: Doctor) => {
    setSelectedUser(user)
    setDrawerOpen(true)
  }

  return (
    <>
      <ReusableTable
        data={flattenDoctors}
        columns={columns}
        onDetailsClick={handleDetailsClick}
      />

      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerTrigger asChild />
        <DrawerContent className="h-screen max-w-md ml-auto p-4">
          {selectedUser && (
            <div>
              <h2 className="text-lg font-semibold mb-4">Doctor Details</h2>
              <p><strong>Name:</strong> {selectedUser.username}</p>
              <p><strong>ID:</strong> {selectedUser.id}</p>
              <p><strong>Email:</strong> {selectedUser.email}</p>
              <p><strong>Phone:</strong> {selectedUser.phoneNumber}</p>
              <p><strong>Date of Birth:</strong> {selectedUser.dateOfBirth}</p>
              <p><strong>BMDC ID:</strong> {selectedUser.BMDC_No}</p>
              <p><strong>Experience:</strong> {selectedUser.experience}</p>
              <Button variant="outline" size="sm" onClick={() => setDrawerOpen(false)}>
                Close
              </Button>
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </>
  )
}
