import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section shell not-found page-top">
      <span className="badge">404</span>
      <h1>Page not found</h1>
      <p>The page you are looking for may have moved, or the link may need another look.</p>
      <Link className="button primary" href="/"><ArrowLeft size={18} /> Back to Home</Link>
    </section>
  );
}
