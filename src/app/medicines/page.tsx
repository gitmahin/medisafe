import React, { Suspense } from "react";
import { MedicinesPage } from "@/src/views/MedicinesPage";

export default function MedicinesRoute() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1440px] px-4 py-12 text-sm text-muted-foreground">Loading medicine registry...</div>}>
      <MedicinesPage />
    </Suspense>
  );
}
