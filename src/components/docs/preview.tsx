import * as React from "react";

// The staged surface a component is shown on. It sits on the glass card so the
// preview reads the same tokens as a real page, in whichever theme is active.
export function Preview({ children }: { children: React.ReactNode }) {
  return (
    <div className="card flex min-h-[180px] flex-wrap items-center justify-center gap-4 p-8">
      {children}
    </div>
  );
}
