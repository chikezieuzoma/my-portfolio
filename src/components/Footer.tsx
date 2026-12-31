import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-mute">
      <div className="shell flex flex-wrap items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} {profile.fullName}</p>
        <p className="flex gap-5">
          {profile.email && <a className="link" href={`mailto:${profile.email}`}>Email</a>}
          <a className="link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="link" href="#main">Back to top</a>
        </p>
      </div>
    </footer>
  );
}
