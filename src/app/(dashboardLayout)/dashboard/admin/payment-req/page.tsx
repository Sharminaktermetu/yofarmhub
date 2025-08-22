'use client'

import { useState } from 'react'


import { Button } from '@/components/atoms/button'
import { ReusableTable, TableColumn } from '@/components/atoms/DataTable'
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/atoms/drawer'


type User = {
  id: number
  name: string
  email: string
}

const sampleUsers: User[] = [
  { id: 1, name: 'Alice', email: 'alice@mail.com' },
  { id: 2, name: 'Bob', email: 'bob@mail.com' },
]

const columns: TableColumn<User>[] = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
]

export default function TableWithDrawer() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  // is loading
  const [isLoading, setIsLoading] = useState(false)

  const handleDetailsClick = (user: User) => {
    setSelectedUser(user)
    setDrawerOpen(true)
    setIsLoading(true)
  }

  return (
    <>
      <ReusableTable
             data={sampleUsers || []}
             columns={columns}
             onDetailsClick={handleDetailsClick}
             currentPage={1}
             pageSize={10}
             totalItems={sampleUsers.length}
             onPageChange={(page) => console.log("Page changed to:", page)}
             // add is loading
             isLoading={isLoading}
           />

      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerTrigger asChild />
        <DrawerContent className="h-full max-w-md ml-auto overflow-y-auto p-4">
          {selectedUser && (
            <div>
              <h2 className="text-lg font-semibold">User Details</h2>
              <p>Name: {selectedUser.name}</p>
              <p>Email: {selectedUser.email}</p>

              <div className="mt-4 flex gap-2">
                <Button>Back To List</Button>
                <Button variant="destructive">Permanently Delete</Button>
              </div>
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </>
  )
}
