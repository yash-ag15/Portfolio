export type SectionIconName =
  | "about"
  | "projects"
  | "experience"
  | "education"
  | "achievements"
  | "skills"
  | "terminal"
  | "contact";

const PATHS: Record<SectionIconName, React.ReactNode> = {
  about: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </>
  ),
  projects: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
    </>
  ),
  experience: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18" />
    </>
  ),
  education: <path d="M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9Zm4 2.2V16c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3v-4.8M21.5 9v5.5" />,
  achievements: (
    <path d="M8 4h8v5a4 4 0 0 1-8 0V4Zm0 1.5H4.5V7A3 3 0 0 0 8 10m8-4.5h3.5V7a3 3 0 0 1-3.5 3M12 13v3.5m-4 3.5h8m-6.5 0 .8-3.5h3.4l.8 3.5" />
  ),
  skills: <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" />,
  terminal: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9.5 3 2.5-3 2.5M12.5 15H17" />
    </>
  ),
  contact: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
};

/** Small line icon shown in a rounded badge next to each section title. */
export function SectionIcon({ name }: { name: SectionIconName }) {
  return (
    <span className="section-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        width="15"
        height="15"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {PATHS[name]}
      </svg>
    </span>
  );
}
