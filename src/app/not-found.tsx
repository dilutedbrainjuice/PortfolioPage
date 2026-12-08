import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-container not-found">
      <p className="eyebrow">404 / Page not found</p>
      <h1>This page isn’t here.</h1>
      <p>The address may have changed. You can return home or explore the personal projects.</p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Link className="button" href="/">Go home</Link>
        <Link className="text-link" href="/#work">Personal projects <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  );
}
