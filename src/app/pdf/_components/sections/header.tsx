import { cn } from "cn";
import { differenceInYears } from "date-fns";
import { Car, Globe, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ComponentType, CSSProperties, ReactNode } from "react";
import { FiLinkedin } from "react-icons/fi";

import { resume } from "@/data";
import Profile from "@/public/profile-cutout.png";

export function Meta({
  Icon,
  children,
  className,
}: {
  Icon: ComponentType<{ className: string }>;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="text-xs">{children}</div>
      <Icon className="size-4 bg-cv-accent stroke-black p-0.5" />
    </div>
  );
}

export function Header({ color }: { color?: string }) {
  const style: CSSProperties & { "--header-bg"?: string } = {
    "--header-bg": color,
  };
  return (
    <div
      style={style}
      className="flex items-center justify-between gap-4 bg-(--header-bg) px-6 py-5 text-white"
    >
      <div className="flex items-center gap-3">
        <Image
          src={Profile}
          alt={`Portrait de ${resume.firstName} ${resume.lastName}`}
          className="size-24 object-cover"
        />
        <PersonalDetails />
      </div>
      <div className="text-2xl font-bold">{resume.title}</div>
      <Informations />
    </div>
  );
}

async function PersonalDetails() {
  return (
    <div className="flex flex-col">
      <span className="text-2xl leading-tight font-bold">
        {resume.firstName}
      </span>
      <span className="text-xl leading-tight">{resume.lastName}</span>
      <span className="text-cv-sm leading-tight font-light">
        {differenceInYears(new Date(), new Date(resume.birthday))} ans
      </span>
    </div>
  );
}

function Informations() {
  const linkedin = resume.socials.find((s) => s.name === "LinkedIn");
  return (
    <div className="flex flex-col items-end gap-0.5">
      <Meta Icon={Mail}>
        <Link href={`mailto:${resume.email}`}>{resume.email}</Link>
      </Meta>
      <Meta Icon={Phone}>
        <Link href={`tel:${resume.phone}`}>{resume.phone}</Link>
      </Meta>
      {linkedin && (
        <Meta Icon={FiLinkedin}>
          <Link href={linkedin.link}>{linkedin.name}</Link>
        </Meta>
      )}
      {resume.website && (
        <Meta Icon={Globe}>
          <Link href={resume.website}>Site web</Link>
        </Meta>
      )}
      {resume.drivingLicense && (
        <Meta Icon={Car}>Permis {resume.drivingLicense}</Meta>
      )}
      {/* <Meta Icon={Home} className="hidden print:flex text-right items-start">
        {meta.address.street}
        <br />
        {meta.address.zip} {meta.address.city}
      </Meta> */}
    </div>
  );
}
