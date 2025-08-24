"use client";

// import { useEffect, useState } from "react";
import Appear from "./Appear";
// import { Skeleton } from "@/components/ui/skeleton";

interface CardProps {
  label: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export default function Card({
  label,
  title,
  description,
  children,
}: CardProps) {
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const timer = setTimeout(() => setLoading(false), 2000); // 2 sec delay
  //   return () => clearTimeout(timer);
  // }, []);

  return (
    <Appear>
      <div className="h-full w-full bg-white rounded-lg shadow-md px-2 py-4 flex flex-col justify-center items-start">
        {/* {loading ? (
          <>
            <Skeleton className="h-full w-full rounded-md" />
          </>
        ) : ( */}
        <>
          <label className="text-sm font-black text-primary">{label}</label>
          <span className="text-lg font-bold">{title}</span>
          <span className="text-sm text-gray-600">{description}</span>
          {children}
        </>
        {/* )} */}
      </div>
    </Appear>
  );
}
