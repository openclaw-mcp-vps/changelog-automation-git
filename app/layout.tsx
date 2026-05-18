import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChangelogAI — Auto-generate changelogs from Git commits",
  description: "Connect your GitHub or GitLab repo, analyze commits with conventional commit patterns, and export beautiful changelogs automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="de8b2d19-0e09-4b18-876f-31fb090c8395"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
