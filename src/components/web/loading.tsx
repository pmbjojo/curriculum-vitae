import { Loader2 } from "lucide-react";

export function Loading() {
  return (
    <div className="flex h-full items-center justify-center text-3xl">
      <Loader2 className="mr-3 size-10 animate-spin"></Loader2>
      <p>Chargement</p>
    </div>
  );
}
