import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-32">
      <h1 className="text-4xl font-bold">This page does not exist</h1>
      <p className="mt-4 text-mute">The link may be old or mistyped.</p>
      <Link href="/" className="btn btn-primary mt-8">Go to the homepage</Link>
    </div>
  );
}
