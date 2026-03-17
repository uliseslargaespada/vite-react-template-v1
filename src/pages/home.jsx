/**
 * Home page.
 *
 * Demonstrates a minimal layout using shadcn/ui components.
 */
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";

export function HomePage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Welcome</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            This is a minimal Vite template with React Router and shadcn/ui components.
          </p>
          <div className="flex gap-2">
            <Button asChild>
              <Link to="/todos">Go to Todos</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/about">About</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="text-xs text-[hsl(var(--muted-foreground))]">
        Deployment note: BrowserRouter requires your CDN to return /index.html for unknown routes.
      </div>
    </div>
  );
}
