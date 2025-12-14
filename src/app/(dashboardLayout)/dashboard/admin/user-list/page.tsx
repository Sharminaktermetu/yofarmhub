'use client';
import UserCard from "@/components/common/Cards/UserCard";
import { userRoutes } from "@/constants/end-point";
import { useFetchResourceQuery } from "@/redux/api/curd";
import { tagTypes } from "@/redux/tag-types";

export interface UserCardProps {
  avatar: string;
  fullName: string;
  userId: string;
  businessName: string;
  email: string;
  phone: string;
  role: string;
  onViewDetails?: () => void;
}

export default function UserList() {
  const { data: fetchedItems } = useFetchResourceQuery({url: userRoutes.get, tags: tagTypes.auth});


  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {fetchedItems?.data.map((user: UserCardProps, index: number) => (
      <UserCard
        key={index}
        avatar={user.avatar}
        fullName={user.fullName}
        userId={user.userId}
        businessName={user.businessName}
        email={user.email}
        phone={user.phone}
        role={user.role}
        onViewDetails={() => alert(`Viewing ${user.fullName}`)}
      />
      ))}
    </div>
  );
}
