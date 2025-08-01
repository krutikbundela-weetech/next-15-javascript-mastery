"use client";

import { X } from "lucide-react";
import Link from "next/link";

export default function SearchFormReset() {
  const reset = () => {
    // Reset the search input
    const form = document.querySelector(".search-form") as HTMLFormElement;
    if (form) form.reset();
  };

  return (
    <>
      <button type="submit" className="search-button" onClick={reset}>
        <Link href={`/`} className="search-btn text-white">
          <X  className="size-5"/>
        </Link>
      </button>
    </>
  );
}
