"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DynamicPrefetcher() {
  const router = useRouter();
  useEffect(() => {
    console.log('prefetching dynamically-prefetched/456');
      router.prefetch('/dynamically-prefetched/456');
  }, [router]);
  return <div>DynamicPrefetcher</div>;
}