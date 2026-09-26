"use client";

import { useState } from "react";
import { Save, RotateCcw, CheckCircle2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

import {
  User,
  Mail,
  Phone,
  Building2,
  Globe,
  Camera,
} from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function ProfilePage() {

  const [fullName, setFullName] = useState("Mohd Subhan");
  const [email, setEmail] = useState("seller@aiselleros.com");
  const [phone, setPhone] = useState("+91 9876543210");
  const [company, setCompany] = useState("Woodluck Enterprises");
  const [website, setWebsite] = useState("https://woodluck.in");

  const [bio, setBio] = useState(
    "Founder of AI Seller OS. Building AI tools for Amazon, Flipkart and Meesho sellers."
  );

  return (
    <div className="space-y-8 p-6">

      {/* Header */}

      <Card>

        <CardContent className="pt-8">

          <div className="flex flex-col items-center gap-6 md:flex-row">

            <div className="relative">

              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-primary/10">

                <User className="h-14 w-14 text-primary" />

              </div>

              <Button
                size="icon"
                className="absolute bottom-0 right-0 rounded-full"
              >
                <Camera className="h-4 w-4" />
              </Button>

            </div>

            <div className="flex-1">

              <h1 className="text-4xl font-bold">
                {fullName}
              </h1>

              <p className="mt-2 text-muted-foreground">
                Founder • AI Seller OS
              </p>

            </div>

          </div>

        </CardContent>

      </Card>

      {/* Personal Information */}

      <Card>

        <CardHeader>

          <CardTitle>
            Personal Information
          </CardTitle>

        </CardHeader>

        <CardContent className="grid gap-6 md:grid-cols-2">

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
              Email
            </Label>

            <div className="relative mt-2">

              <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />

              <Input
                className="pl-10"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

            </div>

          </div>

          <div>

            <Label>
              Phone Number
            </Label>

            <div className="relative mt-2">

              <Phone className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />

              <Input
                className="pl-10"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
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

        </CardContent>

      </Card>

            {/* Business Information */}

      <Card>

        <CardHeader>

          <CardTitle>
            Business Information
          </CardTitle>

        </CardHeader>

        <CardContent className="space-y-6">

          <div>

            <Label>
              Website
            </Label>

            <div className="relative mt-2">

              <Globe className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />

              <Input
                className="pl-10"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />

            </div>

          </div>

          <div>

            <Label>
              About
            </Label>

            <Textarea
              className="mt-2"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />

          </div>

        </CardContent>

      </Card>

      {/* Seller Statistics */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <Card>

          <CardContent className="pt-6 text-center">

            <h3 className="text-sm text-muted-foreground">
              Total Orders
            </h3>

            <p className="mt-2 text-3xl font-bold">
              4,392
            </p>

          </CardContent>

        </Card>

        <Card>

          <CardContent className="pt-6 text-center">

            <h3 className="text-sm text-muted-foreground">
              Delivered
            </h3>

            <p className="mt-2 text-3xl font-bold text-green-600">
              3,063
            </p>

          </CardContent>

        </Card>

        <Card>

          <CardContent className="pt-6 text-center">

            <h3 className="text-sm text-muted-foreground">
              Returned
            </h3>

            <p className="mt-2 text-3xl font-bold text-red-600">
              313
            </p>

          </CardContent>

        </Card>

        <Card>

          <CardContent className="pt-6 text-center">

            <h3 className="text-sm text-muted-foreground">
              Monthly Revenue
            </h3>

            <p className="mt-2 text-3xl font-bold text-primary">
              ₹2.1L
            </p>

          </CardContent>

        </Card>

      </div>

            {/* Workspace Status */}

      <Card>

        <CardHeader>
          <CardTitle>Workspace Status</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-4 md:grid-cols-2">

          <div className="rounded-xl border p-4">
            <p className="text-sm text-muted-foreground">
              Subscription
            </p>

            <div className="mt-2 flex items-center gap-2 font-semibold text-green-600">
              <CheckCircle2 className="h-5 w-5" />
              Lifetime Plan
            </div>
          </div>

          <div className="rounded-xl border p-4">
            <p className="text-sm text-muted-foreground">
              Mesh API
            </p>

            <div className="mt-2 flex items-center gap-2 font-semibold text-green-600">
              <CheckCircle2 className="h-5 w-5" />
              Connected
            </div>
          </div>

          <div className="rounded-xl border p-4">
            <p className="text-sm text-muted-foreground">
              AI Models
            </p>

            <p className="mt-2 font-semibold">
              GPT • Claude • Gemini
            </p>
          </div>

          <div className="rounded-xl border p-4">
            <p className="text-sm text-muted-foreground">
              Workspace
            </p>

            <div className="mt-2 flex items-center gap-2 font-semibold text-green-600">
              <CheckCircle2 className="h-5 w-5" />
              Active
            </div>
          </div>

        </CardContent>

      </Card>

      {/* Actions */}

      <Card>

        <CardHeader>
          <CardTitle>Profile Actions</CardTitle>
        </CardHeader>

        <CardContent>

          <div className="flex flex-wrap gap-4">

            <Button
              onClick={() => {
                toast({
                  title: "Profile Saved",
                  description: "Your profile has been updated successfully.",
                  variant: "success",
                });
              }}
            >
              <Save className="mr-2 h-4 w-4" />
              Save Profile
            </Button>

            <Button
              variant="outline"
              onClick={() => {
                setFullName("Mohd Subhan");
                setEmail("seller@aiselleros.com");
                setPhone("+91 9876543210");
                setCompany("Woodluck Enterprises");
                setWebsite("https://woodluck.in");
                setBio(
                  "Founder of AI Seller OS. Building AI tools for Amazon, Flipkart and Meesho sellers."
                );

                toast({
                  title: "Profile Reset",
                  description: "Default values restored successfully.",
                });
              }}
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset Profile
            </Button>

          </div>

        </CardContent>

      </Card>
    </div>
  );
}