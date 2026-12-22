"use client";

import { useState } from "react";

import {
  InviteMembersDialog,
  type InviteMembersResult,
} from "@/components/shared/invite-members-dialog";
import { MembersFilters } from "@/features/members/components/members-filters";
import { MembersPageHeader } from "@/features/members/components/members-page-header";
import { MembersTable } from "@/features/members/components/members-table";
import { RevokeSessionsDialog } from "@/features/members/components/revoke-sessions-dialog";
import {
  MEMBERS_ALL_VALUE,
  MEMBERS_DEMO_ORGANIZATION_NAME,
  MEMBERS_DEMO_ROWS,
  MEMBERS_SUMMARY_LABEL,
  MEMBER_ROLES,
  MEMBER_TEAMS,
  type MemberRole,
  type MemberRow,
  type MembersTabValue,
  type MembersTeamFilterValue,
} from "@/features/members/data/members-mock";
import { inviteMembersSchema } from "@/features/members/schemas/invite-members.schema";
import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS } from "@/lib/authorization/permissions";

function createInitialMembers(): MemberRow[] {
  return MEMBERS_DEMO_ROWS.map((member) => ({ ...member }));
}

/**
 * Isolated demo experience. All member data and actions stay local to the
 * browser and never call the members API.
 */
export function MembersDemoPage() {
  const { hasPermission } = usePermissions();
  const canManage = hasPermission(PERMISSIONS.MEMBERS_MANAGE);

  const [members, setMembers] = useState<MemberRow[]>(createInitialMembers);
  const [tab, setTab] = useState<MembersTabValue>("all");
  const [team, setTeam] = useState<MembersTeamFilterValue>(MEMBERS_ALL_VALUE);
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [revokeTarget, setRevokeTarget] = useState<MemberRow | null>(null);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const filteredMembers = members.filter((member) => {
    if (tab === "mentors" && member.role !== "Mentor") return false;
    if (tab === "students" && member.role !== "Student") return false;
    if (tab === "pending_invites" && member.membership !== "invite_pending") {
      return false;
    }
    if (team !== MEMBERS_ALL_VALUE && member.team !== team) return false;
    return true;
  });

  function resetFilters() {
    setTab("all");
    setTeam(MEMBERS_ALL_VALUE);
  }

  function openInviteDialog() {
    setDemoNotice(null);
    setIsInviteOpen(true);
  }

  function handleInviteSubmitted(result: InviteMembersResult) {
    setIsInviteOpen(false);

    const invitationLabel = result.count === 1 ? "invitation" : "invitations";
    const selectedTeam = MEMBER_TEAMS.find((option) => option === result.team);
    const selectedRole = MEMBER_ROLES.find((option) => option === result.role);

    if (!selectedTeam || !selectedRole) return;

    setDemoNotice(
      `Demo only: ${result.count} ${invitationLabel} for ${selectedTeam} (${selectedRole}) passed validation. No SMS was sent to ${MEMBERS_DEMO_ORGANIZATION_NAME}.`,
    );
  }

  function handleRoleChange(memberId: string, role: MemberRole) {
    const target = members.find((member) => member.id === memberId);
    if (!target) return;

    setMembers((current) =>
      current.map((member) =>
        member.id === memberId ? { ...member, role } : member,
      ),
    );

    setDemoNotice(
      `Demo only: ${target.name}'s role was changed to ${role} locally. No server change was made.`,
    );
  }

  function openRevokeDialog(member: MemberRow) {
    setDemoNotice(null);
    setRevokeTarget(member);
  }

  function handleRevokeConfirmed() {
    if (!revokeTarget) return;

    const name = revokeTarget.name;
    setRevokeTarget(null);
    setDemoNotice(
      `Demo only: sessions for ${name} were not revoked. No server change was made.`,
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <MembersPageHeader
        summary={MEMBERS_SUMMARY_LABEL}
        canInvite={canManage}
        onInvite={openInviteDialog}
      />

      <p
        role="note"
        className="body-xs-regular rounded-lg border border-amber-500/30 bg-amber-500/5 px-3.5 py-2.5 text-muted-foreground"
      >
        Demo preview — members, teams, presence, roles, and invitations in this
        session are static mock data. No server changes are made.
      </p>

      {demoNotice ? (
        <p
          role="status"
          className="body-xs-regular rounded-lg border border-border bg-card px-3.5 py-2.5 text-muted-foreground"
        >
          {demoNotice}
        </p>
      ) : null}

      <section
        aria-label="Organization members"
        className="rounded-2xl border border-border bg-card p-4 sm:p-6"
      >
        <MembersFilters
          tab={tab}
          team={team}
          onTabChange={setTab}
          onTeamChange={setTeam}
        />
        <MembersTable
          rows={filteredMembers}
          canManage={canManage}
          onRoleChange={handleRoleChange}
          onRevokeSessions={openRevokeDialog}
          onResetFilters={resetFilters}
        />
      </section>

      {isInviteOpen ? (
        <InviteMembersDialog
          onClose={() => setIsInviteOpen(false)}
          onSubmitted={handleInviteSubmitted}
          schema={inviteMembersSchema}
          teams={MEMBER_TEAMS}
          roles={MEMBER_ROLES}
          organizationName={MEMBERS_DEMO_ORGANIZATION_NAME}
        />
      ) : null}

      {revokeTarget ? (
        <RevokeSessionsDialog
          key={revokeTarget.id}
          member={revokeTarget}
          onClose={() => setRevokeTarget(null)}
          onConfirm={handleRevokeConfirmed}
        />
      ) : null}
    </div>
  );
}
