export type TeamRole = "Owner" | "Manager" | "Support";

export type TeamStatus = "Active" | "Inactive";

export interface TeamMember {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  role: TeamRole;
  status: TeamStatus;
  lastLogin: string;
}