'use client'

import { useState } from 'react'


import { Button } from '@/components/atoms/button'
import { ReusableTable, TableColumn } from '@/components/atoms/DataTable'
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/atoms/drawer'
import { useFetchResourceQuery } from '@/redux/api/curd'
import {  patientRoutes } from '@/constants/end-point'
import { tagTypes } from '@/redux/tag-types'


export type User = {
  id: number
  username: string
  email: string

  phoneNumber?: string
  dateOfBirth?: string
  
}

const sampleUsers: User[] = [
  { id: 1, username: 'Alice', email: 'alice@mail.com', phoneNumber: '123-456-7890', dateOfBirth: '1990-01-01' },
  { id: 2, username: 'Bob', email: 'bob@mail.com', phoneNumber: '987-654-3210', dateOfBirth: '1992-02-02' },
]

const columns: TableColumn<User>[] = [
  { key: 'username', label: 'Patient Name' },
  { key: 'id', label: 'Patient ID' },
  { key: 'email', label: 'Email Address' },
  { key: 'phoneNumber', label: 'Phone Number' },
  { key: 'dateOfBirth', label: 'Date of Birth' },
]

export default function TableWithDrawer() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const { data: patient, isLoading: isPatientLoading } = useFetchResourceQuery({
        url: patientRoutes.get,
        tags: tagTypes.patient
    });
   const patientData = patient?.result?.users || [];


  const handleDetailsClick = (user: User) => {
    setSelectedUser(user)
    setDrawerOpen(true)
  }

  return (
    <>
      <ReusableTable
        data={patientData || sampleUsers}
        columns={columns}
        onDetailsClick={handleDetailsClick}
      />

      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerTrigger asChild />
        <DrawerContent className="h-screen max-w-md ml-auto  p-4">
          {selectedUser && (
            <div>
              <h2 className="text-lg font-semibold mb-4">Patient Details</h2>
              <p><strong>Name:</strong> {selectedUser.username}</p>
              <p><strong>ID:</strong> {selectedUser.id}</p>
              <p><strong>Email:</strong> {selectedUser.email}</p>
              <p><strong>Phone:</strong> {selectedUser.phoneNumber}</p>
              <p><strong>Date of Birth:</strong> {selectedUser.dateOfBirth}</p>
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
