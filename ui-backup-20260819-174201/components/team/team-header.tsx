import { Users, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TeamHeaderProps {
  onAddMember: () => void;
}

export default function TeamHeader({
  onAddMember,
}: TeamHeaderProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-card p-6 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-4">
        <div className="rounded-full bg-primary/10 p-3">
          <Users className="h-8 w-8 text-primary" />
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            Team Management
          </h1>

          <p className="text-muted-foreground">
            Manage your team members and permissions.
          </p>
        </div>
      </div>

      <Button onClick={onAddMember}>
        <UserPlus className="mr-2 h-4 w-4" />
        Add Member
      </Button>
    </div>
  );
}