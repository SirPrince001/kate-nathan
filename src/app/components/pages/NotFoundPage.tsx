import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-offwhite">
      <div className="text-center px-4">
        <p className="text-gold text-sm tracking-widest uppercase mb-3">Error 404</p>
        <h1 className="text-navy mb-4">Page Not Found</h1>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-navy text-white px-8 py-3.5 rounded-md hover:bg-charcoal transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
