/**
 * About page.
 *
 * Exists to demonstrate multiple routes.
 */
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";

export function AboutPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>About this template</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-sm text-[hsl(var(--muted-foreground))]">Includes:</p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-[hsl(var(--muted-foreground))]">
          <li>Vite + React</li>
          <li>React Router (BrowserRouter)</li>
          <li>Tailwind CSS (v4 via Vite plugin)</li>
          <li>shadcn/ui-ready structure (JavaScript mode)</li>
          <li>`next-themes` provider for light/dark/system mode</li>
          <li>`sonner` toast notifications</li>
          <li>ESLint with React Hooks + React Refresh rules</li>
        </ul>
      </CardContent>
    </Card>
  );
}
