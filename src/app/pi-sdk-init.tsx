
"use client";

import Script from "next/script";

// declare global {
//   interface Window {
//     Pi?: {
//       init: (config: { version: string; sandbox?: boolean }) => void;
//     };
//   }
// }

declare global {
  interface Window {
    Pi?: {
      init: (config: { version: string; sandbox?: boolean }) => void;
      authenticate: (
        scopes: string[],
        onIncompletePaymentFound: (payment: unknown) => void
      ) => Promise<{
        accessToken: string;
        user: {
          uid: string;
          username: string;
        };
      }>;
    };
  }
}

export default function PiSdkInit() {
  return (
    <Script
      src="https://sdk.minepi.com/pi-sdk.js"
      strategy="afterInteractive"
      onLoad={() => {
        if (window.Pi) {
          window.Pi.init({ version: "2.0" });
          console.log("Pi SDK initialized successfully.");
        }
      }}
    />
  );
}
