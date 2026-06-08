"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminResultsPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/admin/matches");
  }, [router]);
  return null;
}
