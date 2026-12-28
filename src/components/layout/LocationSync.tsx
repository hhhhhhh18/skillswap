"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { LOCATION_CHANGE_EVENT } from "@/lib/location-events";

/**
 * Bridges Next.js router navigations (for example clicking the logo or a
 * navigation link) to the URL-backed filter store used by skill discovery.
 */
export function LocationSync() {
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();

  useEffect(() => {
    window.dispatchEvent(new Event(LOCATION_CHANGE_EVENT));
  }, [searchKey]);

  return null;
}
