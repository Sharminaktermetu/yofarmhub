import { USER_ROLE } from '@/constant/role'
import { DrawerItem, userRole } from '@/types/userRole'

import { FiUser } from "react-icons/fi";

import { BsPrescription2 } from "react-icons/bs";
import { LiaBusinessTimeSolid } from "react-icons/lia";
import { FaUserDoctor } from "react-icons/fa6";
import { IoIosLogOut } from "react-icons/io";
import { CiHospital1 } from "react-icons/ci";
import { HeartPulse } from 'lucide-react';
import { LiaMoneyBillWaveSolid } from "react-icons/lia";

export const drawerItems = (role: userRole): DrawerItem[] => {
  const roleMenus: DrawerItem[] = []
  const defaultMenus = [
    {
      title: 'Profile',
      path: `${role as string}`,
      icon: FiUser,
    },
  ]
  switch (role) {
    case USER_ROLE.ADMIN:
      roleMenus.push(
        {
          title: 'Doctor Info',
          path: `${role}/doctor-info`,
          icon: FaUserDoctor,
        },
        {
          title: 'Patient Info',
          path: `${role}/patient-info`,
          icon: HeartPulse,
        },
        {
          title: 'Diagnostic Info',
          path: `${role}/diagnostic-info`,
          icon: CiHospital1,
        },
        {
          title: 'Payment Request',
          path: `${role}/payment-req`,
          icon: LiaMoneyBillWaveSolid,
        },
       
     
      )
      break

    case USER_ROLE.Diagnostic:
      roleMenus.push(
        {
          title: 'Reports Upload',
          path: `${role}/report-upload`,
          icon: BsPrescription2,
        },
        {
          title: 'Report History',
          path: `${role}/report-history`,
          icon: LiaBusinessTimeSolid,
        },
      
      )
      break

    // Add additional roles as needed

    default:
      break
  }

  return [...roleMenus, ...defaultMenus]
}

export const footerItems = [
 
  {
    title: '',
    path: '#',
    icon: IoIosLogOut,
  },
]
