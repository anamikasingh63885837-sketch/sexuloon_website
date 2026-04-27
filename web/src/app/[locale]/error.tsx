"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page py-16">
      <h1 className="text-h1">Something broke on our end.</h1>
      <p className="mt-3 max-w-prose text-body-lg text-neutral-700">
        Not your fault. Try once more — or talk to a doctor while we fix it.
      </p>
      <div className="mt-5 flex gap-2">
        <Button variant="primary" size="lg" onClick={reset}>
          Try again
        </Button>
      </div>
    </div>
  );
}
