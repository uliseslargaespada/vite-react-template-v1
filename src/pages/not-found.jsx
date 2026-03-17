/**
 * Not Found route.
 *
 * In a SPA, unknown routes are handled client-side.
 */
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";

export function NotFoundPage() {
  return (
    <div className="py-10">
      <Card>
        <CardHeader>
          <CardTitle>404 - Page not found</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            The page you requested does not exist.
          </p>
          <Button asChild>
            <Link to="/">Back to Home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
