import { TeamMember } from "./types";

export const defaultTeamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Mohd Subhan",
    email: "admin@aiselleros.com",
    phone: "+91 9876543210",
    department: "Management",
    role: "Owner",
    status: "Active",
    lastLogin: "Today, 10:30 AM",
  },
  {
    id: 2,
    name: "Rahul Sharma",
    email: "rahul@aiselleros.com",
    phone: "+91 9876500001",
    department: "Sales",
    role: "Manager",
    status: "Active",
    lastLogin: "Yesterday",
  },
  {
    id: 3,
    name: "Priya Singh",
    email: "priya@aiselleros.com",
    phone: "+91 9876500002",
    department: "Support",
    role: "Support",
    status: "Inactive",
    lastLogin: "2 Days Ago",
  },
];