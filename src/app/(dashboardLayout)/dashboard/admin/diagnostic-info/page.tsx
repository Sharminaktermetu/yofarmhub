"use client";

import { useState } from "react";

import { Button } from "@/components/atoms/button";
import { ReusableTable, TableColumn } from "@/components/atoms/DataTable";
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
} from "@/components/atoms/drawer";
import { useFetchResourceQuery } from "@/redux/api/curd";
import { diagnosticRoutes } from "@/constants/end-point";
import { tagTypes } from "@/redux/tag-types";

export type Diagnostic = {
  id: number;
  username: string;
  email: string;
  uniqueId: string;
  phoneNumber?: string;
  dateOfBirth?: string;
};

const columns: TableColumn<Diagnostic>[] = [
  { key: "username", label: "Dignostic Name" },
  { key: "uniqueId", label: "Dignostic ID" },

  { key: "email", label: "Email Address" },
  { key: "phoneNumber", label: "Phone Number" },
  { key: "dateOfBirth", label: "Date of Birth" },
];

export default function TableWithDrawer() {
  const [selectedUser, setSelectedUser] = useState<Diagnostic | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(4);

  const { data: diagnostic, isLoading: isDiagnosticLoading } =
    useFetchResourceQuery({
      url: `${diagnosticRoutes.get}?page=${page}&limit=${limit}`,
      tags: tagTypes.diagnostic,
    });

  console.log(diagnostic);
  const diagnosticData = diagnostic?.result || [];
  const totalItems = diagnostic?.meta.total || 0;



  const handleDetailsClick = (user: Diagnostic) => {
    setSelectedUser(user);
    setDrawerOpen(true);
  };

  return (
    <>
      <ReusableTable
        data={diagnosticData}
        columns={columns}
        onDetailsClick={handleDetailsClick}
        currentPage={page}
        pageSize={limit}
        totalItems={totalItems}
        onPageChange={setPage}
        isLoading={isDiagnosticLoading}
      />

      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerTrigger asChild />
        <DrawerContent className="h-screen max-w-md ml-auto  p-4">
          {selectedUser && (
            <div>
              <h2 className="text-lg font-semibold mb-4">Patient Details</h2>
              <p>
                <strong>Name:</strong> {selectedUser.username}
              </p>
              <p>
                <strong>ID:</strong> {selectedUser.id}
              </p>
              <p>
                <strong>Email:</strong> {selectedUser.email}
              </p>
              <p>
                <strong>Phone:</strong> {selectedUser.phoneNumber}
              </p>
              <p>
                <strong>Date of Birth:</strong> {selectedUser.dateOfBirth}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDrawerOpen(false)}
              >
                Close
              </Button>
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </>
  );
}
