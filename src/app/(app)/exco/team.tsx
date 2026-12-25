import React from "react";
import Image from "next/image";
import { FaLinkedin } from "react-icons/fa6";
import type { ExcoMemberProfile } from "@/lib/exco";

export interface TeamProps {
  memberDetailList: ExcoMemberProfile[];
  body?: "mainBody" | "studentChapter";
}

interface RosterTier {
  id: string;
  title: string;
  aspectRatio: "3 / 4" | "4 / 5" | "1 / 1";
  imageHeight: number;
  isLeader?: boolean;
  members: ExcoMemberProfile[];
}

const HONORIFIC_PATTERN = /^(eng\.?|dr\.?|prof\.?|mr\.?|ms\.?|mrs\.?)$/i;

function getInitials(name: string): string {
  const words = name
    .replace(/[()]/g, "")
    .split(/\s+/)
    .filter((word) => word.length > 0 && !HONORIFIC_PATTERN.test(word));

  if (words.length === 0) {
    return name.trim().charAt(0).toUpperCase() || "?";
  }

  if (words.length === 1) {
    return words[0].charAt(0).toUpperCase();
  }

  return `${words[0].charAt(0)}${words[words.length - 1].charAt(0)}`.toUpperCase();
}

function isPlaceholderAvatar(avatarSRC: string): boolean {
  return !avatarSRC || avatarSRC.endsWith("/member.webp");
}

function isFeaturedRole(role: string, body: "mainBody" | "studentChapter") {
  const r = role.trim().toLowerCase();
  if (body === "mainBody") {
    return (
      r === "president" ||
      r === "immediate past president" ||
      r === "deputy president" ||
      r === "joint secretary" ||
      r === "treasurer"
    );
  }
  return (
    r === "president" ||
    r === "vice president" ||
    r === "joint secretary" ||
    r === "treasurer" ||
    r === "chief organizer" ||
    r === "chief organiser"
  );
}

function groupMembersIntoTiers(
  members: ExcoMemberProfile[],
  body: "mainBody" | "studentChapter",
): RosterTier[] {
  const featured: ExcoMemberProfile[] = [];
  const officers: ExcoMemberProfile[] = [];
  const committee: ExcoMemberProfile[] = [];

  for (const member of members) {
    const normalizedRole = member.role.trim().toLowerCase();

    if (normalizedRole.includes("committee member")) {
      committee.push(member);
    } else if (isFeaturedRole(member.role, body)) {
      featured.push(member);
    } else {
      officers.push(member);
    }
  }

  const tiers: RosterTier[] = [];

  if (featured.length > 0) {
    tiers.push({
      id: "leadership",
      title: "Executive leadership",
      aspectRatio: "3 / 4",
      imageHeight: 400,
      isLeader: true,
      members: featured,
    });
  }

  if (officers.length > 0) {
    tiers.push({
      id: "officers",
      title: body === "mainBody" ? "Office bearers" : "Directors & editorial",
      aspectRatio: "4 / 5",
      imageHeight: 375,
      members: officers,
    });
  }

  if (committee.length > 0) {
    tiers.push({
      id: "committee",
      title: "Committee members",
      aspectRatio: "1 / 1",
      imageHeight: 300,
      members: committee,
    });
  }

  return tiers;
}

function ExcoMemberCard({
  member,
  aspectRatio,
  imageHeight,
  isLeader = false,
}: {
  member: ExcoMemberProfile;
  aspectRatio: RosterTier["aspectRatio"];
  imageHeight: number;
  isLeader?: boolean;
}) {
  const { name, role, linkedin, avatarSRC } = member;

  return (
    <article className="group flex overflow-hidden rounded-xl border border-surface-border bg-white">
      <div
        style={{ aspectRatio }}
        className="relative w-32 shrink-0 overflow-hidden bg-surface-stone sm:w-36"
      >
        {isPlaceholderAvatar(avatarSRC) ? (
          <div className="flex h-full w-full items-center justify-center bg-surface-stone text-theme-maroon/45">
            <span className="font-display text-2xl font-semibold tracking-wide">
              {getInitials(name)}
            </span>
          </div>
        ) : (
          <Image
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            src={avatarSRC}
            alt={name}
            width={300}
            height={imageHeight}
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
        <div>
          {isLeader ? (
            <>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-theme-maroon">
                {role}
              </p>
              <h3 className="mt-1 font-display text-base font-semibold leading-snug text-ink sm:text-lg">
                {name}
              </h3>
            </>
          ) : (
            <>
              <h3 className="font-display text-sm font-semibold leading-snug text-ink sm:text-base">
                {name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                {role}
              </p>
            </>
          )}
        </div>

        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`LinkedIn profile of ${name}`}
            className="mt-3 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-ink-muted no-underline transition-colors hover:text-theme-maroon"
          >
            <FaLinkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function Team({
  memberDetailList,
  body = "mainBody",
}: TeamProps) {
  const tiers = groupMembersIntoTiers(memberDetailList, body);

  return (
    <div className="space-y-14">
      {tiers.map((tier) => (
        <section key={tier.id} aria-labelledby={`tier-${tier.id}`}>
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2
              id={`tier-${tier.id}`}
              className="font-display text-2xl font-bold tracking-tight text-ink"
            >
              {tier.title}
            </h2>
            <span className="text-xs font-medium tabular-nums text-ink-muted">
              {tier.members.length}{" "}
              {tier.members.length === 1 ? "member" : "members"}
            </span>
          </div>

          <div
            className={
              tier.isLeader
                ? "grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
                : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            }
          >
            {tier.members.map((member) => (
              <ExcoMemberCard
                key={`${member.name}-${member.role}`}
                member={member}
                aspectRatio={tier.aspectRatio}
                imageHeight={tier.imageHeight}
                isLeader={tier.isLeader}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
