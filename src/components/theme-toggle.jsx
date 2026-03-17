/**
 * Theme selector for light, dark, and system modes.
 */
import { LaptopMinimal, MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.jsx";

const themeOptions = [
  { value: "system", label: "System", icon: LaptopMinimal },
  { value: "light", label: "Light", icon: SunMedium },
  { value: "dark", label: "Dark", icon: MoonStar },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const activeTheme = theme ?? "system";
  const activeOption = themeOptions.find((option) => option.value === activeTheme) ?? themeOptions[0];
  const ActiveIcon = activeOption.icon;

  return (
    <Select value={activeTheme} onValueChange={setTheme}>
      <SelectTrigger className="min-w-36" aria-label="Select theme">
        <span className="flex items-center gap-2">
          <ActiveIcon className="h-4 w-4 text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
          <SelectValue />
        </span>
      </SelectTrigger>
      <SelectContent align="end">
        {themeOptions.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            <option.icon className="h-4 w-4" aria-hidden="true" />
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
