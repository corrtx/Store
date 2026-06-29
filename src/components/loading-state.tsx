"use client";

import Image from "next/image";

export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="mx-auto flex min-h-[55vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="text-lg font-medium text-black">{label}</p>
      <Image
        src="/loading-emblem.png"
        alt="Loading emblem"
        width={84}
        height={84}
        className="mt-5 h-20 w-20 object-contain"
      />
    </div>
  );
}
