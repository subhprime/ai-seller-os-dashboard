"use client";

import { useState } from "react";
import { Save, RotateCcw } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import {
  User,
  Mail,
  Building2,
  Settings,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const [fullName, setFullName] = useState("Mohd Subhan");
  const [company, setCompany] = useState("Woodluck Enterprises");
  const [email, setEmail] = useState("seller@aiselleros.com");

  return (
    <div className="space-y-8 p-6">

      {/* Header */}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-3xl">
            <Settings className="h-8 w-8 text-primary" />
            Settings
          </CardTitle>

          <p className="text-muted-foreground">
            Manage your AI Seller OS preferences and account details.
          </p>
        </CardHeader>
      </Card>

      {/* Profile */}

      <Card>

        <CardHeader>

          <CardTitle>
            Profile Information
          </CardTitle>

        </CardHeader>

        <CardContent className="space-y-6">

          <div>

            <Label>
              Full Name
            </Label>

            <div className="relative mt-2">

              <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />

              <Input
                className="pl-10"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />

            </div>

          </div>

          <div>

            <Label>
              Business Name
            </Label>

            <div className="relative mt-2">

              <Building2 className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />

              <Input
                className="pl-10"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />

            </div>

          </div>

          <div>

            <Label>
              Email Address
            </Label>

            <div className="relative mt-2">

              <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />

              <Input
                className="pl-10"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

            </div>

          </div>

        </CardContent>

      </Card>

            {/* Appearance */}

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>

        <CardContent>

          <Label>Choose Theme</Label>

          <div className="mt-4 flex flex-wrap gap-3">

            <Button variant="default">
              🌞 Light
            </Button>

            <Button variant="outline">
              🌙 Dark
            </Button>

            <Button variant="outline">
              💻 System
            </Button>

          </div>

        </CardContent>
      </Card>

      {/* Notifications */}

      <Card>

        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>

        <CardContent className="space-y-5">

          <label className="flex items-center gap-3">

            <input type="checkbox" defaultChecked />

            <span>Email Notifications</span>

          </label>

          <label className="flex items-center gap-3">

            <input type="checkbox" defaultChecked />

            <span>Push Notifications</span>

          </label>

          <label className="flex items-center gap-3">

            <input type="checkbox" />

            <span>Marketing Emails</span>

          </label>

        </CardContent>

      </Card>

      {/* Mesh API */}

      <Card>

        <CardHeader>
          <CardTitle>Mesh API</CardTitle>
        </CardHeader>

        <CardContent className="space-y-5">

          <div className="flex items-center justify-between">

            <div>

              <h3 className="font-semibold">
                Connection Status
              </h3>

              <p className="text-sm text-muted-foreground">
                Mesh API is configured from .env.local
              </p>

            </div>

            <span className="rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
              Connected
            </span>

          </div>

          <div>

            <Label>API Key</Label>

            <Input
              className="mt-2"
              type="password"
              value="************************************"
              readOnly
            />

          </div>

          <Button variant="outline">
            Test Connection
          </Button>

        </CardContent>

      </Card>

      {/* Actions */}

<Card>

  <CardHeader>
    <CardTitle>Actions</CardTitle>
  </CardHeader>

  <CardContent>

    <div className="flex flex-wrap gap-4">

      <Button
        onClick={() => {
          toast({
            title: "Settings Saved",
            description: "Your preferences have been saved successfully.",
            variant: "success",
          });
        }}
      >
        <Save className="mr-2 h-4 w-4" />
        Save Changes
      </Button>

      <Button
        variant="outline"
        onClick={() => {
          setFullName("Mohd Subhan");
          setCompany("Woodluck Enterprises");
          setEmail("seller@aiselleros.com");

          toast({
            title: "Settings Reset",
            description: "All fields have been restored.",
          });
        }}
      >
        <RotateCcw className="mr-2 h-4 w-4" />
        Reset
      </Button>

    </div>

  </CardContent>

</Card>
          </div>
  );
}