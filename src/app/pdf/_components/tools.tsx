"use client";

import { cn } from "cn";
import { Download, Printer } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { fileName } from "@/lib/utils";

export function Tools() {
  return (
    <div className="fixed right-5 bottom-5 flex flex-col gap-3 sm:flex-row print:hidden">
      <Link
        href={`/${fileName}`}
        className={cn(buttonVariants({ className: "size-9 sm:size-auto" }))}
      >
        <Printer />
        <span className="hidden sm:block">Imprimer</span>
      </Link>
      <a
        href={`/${fileName}`}
        download
        className={cn(buttonVariants({ className: "size-9 sm:size-auto" }))}
      >
        <Download />
        <span className="hidden sm:block">Télécharger</span>
      </a>
    </div>
  );
}
