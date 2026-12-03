"use client";

import { useState } from "react";
import { clearSyncCache, type ClearSyncOptions } from  "@/app/lib/clearSync";

interface ClearSyncButtonProps extends ClearSyncOptions {
  label?: string;
  className?: string;
  /** Called after cache is cleared (e.g. to update local UI state) */
  onCleared?: () => void;
}

export default function ClearSyncButton({
  label = "Clear selection",
  className = "",
  onCleared,
  ...clearOptions
}: ClearSyncButtonProps) {
  const [cleared, setCleared] = useState(false);

  function handleClick() {
    clearSyncCache(clearOptions);
    onCleared?.();
    setCleared(true);
    setTimeout(() => setCleared(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`clear-sync-btn ${className}`}
    >
      {cleared ? "Cleared" : label}

      
    </button>
  );
}
