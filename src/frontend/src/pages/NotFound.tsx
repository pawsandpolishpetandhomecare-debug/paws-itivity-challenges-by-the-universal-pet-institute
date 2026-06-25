import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
      <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
        <span className="font-display text-3xl font-bold text-muted-foreground">
          404
        </span>
      </div>
      <h1 className="font-display text-2xl font-bold text-foreground mb-2">
        Page Not Found
      </h1>
      <p className="text-muted-foreground max-w-md mb-6">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="flex gap-3">
        <Button variant="outline" asChild>
          <a href="/" data-ocid="notfound.back.link">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </a>
        </Button>
        <Button asChild>
          <Link to="/" data-ocid="notfound.home.link">
            <Home className="w-4 h-4 mr-2" />
            Home
          </Link>
        </Button>
      </div>
    </div>
  );
}
