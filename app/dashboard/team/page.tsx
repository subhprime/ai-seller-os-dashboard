"use client";

import { useEffect, useState } from "react";

import TeamHeader from "@/components/team/team-header";
import TeamStats from "@/components/team/team-stats";
import TeamTable from "@/components/team/team-table";
import AddMemberDialog from "@/components/team/add-member-dialog";
import EditMemberDialog from "@/components/team/edit-member-dialog";
import DeleteMemberDialog from "@/components/team/delete-member-dialog";

import { defaultTeamMembers } from "@/components/team/data";
import { TeamMember } from "@/components/team/types";

import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [search, setSearch] = useState("");

  const [addOpen, setAddOpen] = useState(false);

  const [editOpen, setEditOpen] = useState(false);
  const [editingMember, setEditingMember] =
    useState<TeamMember | null>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingMember, setDeletingMember] =
    useState<TeamMember | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("team-members");

    if (saved) {
      setMembers(JSON.parse(saved));
    } else {
      setMembers(defaultTeamMembers);
    }
  }, []);

  useEffect(() => {
    if (members.length > 0) {
      localStorage.setItem(
        "team-members",
        JSON.stringify(members)
      );
    }
  }, [members]);

  const filteredMembers = members.filter((member) => {
    const keyword = search.toLowerCase();

    return (
      member.name.toLowerCase().includes(keyword) ||
      member.email.toLowerCase().includes(keyword) ||
      member.department.toLowerCase().includes(keyword)
    );
  });

  function addMember(member: TeamMember) {
    setMembers((prev) => [...prev, member]);

    toast({
      title: "Member Added",
      description: "New member added successfully.",
    });
  }

  function updateMember(member: TeamMember) {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === member.id ? member : m
      )
    );

    toast({
      title: "Member Updated",
      description: "Changes saved successfully.",
    });
  }

  function deleteMember() {
    if (!deletingMember) return;

    setMembers((prev) =>
      prev.filter(
        (m) => m.id !== deletingMember.id
      )
    );

    setDeletingMember(null);
    setDeleteOpen(false);

    toast({
      title: "Member Deleted",
      description: "Team member removed.",
    });
  }

  return (
    <div className="space-y-6 p-6">

      <TeamHeader
        onAddMember={() => setAddOpen(true)}
      />

      <TeamStats members={members} />

      <Input
        placeholder="Search member..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <TeamTable
        members={filteredMembers}
        onEdit={(member) => {
          setEditingMember(member);
          setEditOpen(true);
        }}
        onDelete={(member) => {
          setDeletingMember(member);
          setDeleteOpen(true);
        }}
      />
            <AddMemberDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onAdd={addMember}
      />

      <EditMemberDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        member={editingMember}
        onSave={updateMember}
      />

      <DeleteMemberDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        member={deletingMember}
        onDelete={deleteMember}
      />

    </div>
  );
}