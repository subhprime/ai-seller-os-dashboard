import { Users, ShieldCheck, UserCheck, UserX } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { TeamMember } from "./types";

interface TeamStatsProps {
  members: TeamMember[];
}

export default function TeamStats({
  members,
}: TeamStatsProps) {
  const total = members.length;

  const active = members.filter(
    (m) => m.status === "Active"
  ).length;

  const inactive = members.filter(
    (m) => m.status === "Inactive"
  ).length;

  const owners = members.filter(
    (m) => m.role === "Owner"
  ).length;

  const stats = [
    {
      title: "Total Members",
      value: total,
      icon: Users,
    },
    {
      title: "Active Members",
      value: active,
      icon: UserCheck,
    },
    {
      title: "Owners",
      value: owners,
      icon: ShieldCheck,
    },
    {
      title: "Inactive",
      value: inactive,
      icon: UserX,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <Card key={item.title}>
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm text-muted-foreground">
                  {item.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  {item.value}
                </h2>
              </div>

              <div className="rounded-full bg-primary/10 p-3">
                <Icon className="h-6 w-6 text-primary" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}