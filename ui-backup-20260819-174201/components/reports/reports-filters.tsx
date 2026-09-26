"use client";

import { Search, Calendar, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ReportsFilters() {
  return (
    <Card className="border-border/60 shadow-sm rounded-2xl">
      <CardContent className="p-5">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">

          <div className="relative lg:col-span-2">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              placeholder="Search reports..."
              className="pl-10 rounded-xl"
            />
          </div>

          <select className="h-10 rounded-xl border border-border bg-background px-3 text-sm">
            <option>Today</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Year</option>
          </select>

          <div className="flex gap-2">

            <Button variant="outline" className="flex-1 rounded-xl">
              <Calendar className="mr-2 h-4 w-4" />
              Date
            </Button>

            <Button variant="outline" className="flex-1 rounded-xl">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>

          </div>

        </div>
      </CardContent>
    </Card>
  );
}

export default ReportsFilters;