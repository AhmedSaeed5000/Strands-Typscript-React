"use client";
// ADDED: "./suggestions" (useGenUiInterruptSuggestions) is imported by the useInterrupt Code tab's
// page.tsx but never shown. Stand-in modelled on the Headless Interrupts page's own suggestions.

import { useConfigureSuggestions } from "@copilotkit/react-core/v2";

export function useGenUiInterruptSuggestions() {
  useConfigureSuggestions({
    suggestions: [
      {
        title: "Book a call with sales",
        message: "Book an intro call with the sales team to discuss pricing.",
      },
    ],
    available: "always",
  });
}
