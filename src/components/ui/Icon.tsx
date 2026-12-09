import { icons, type IconName } from "@/core/icons";

export function Icon({ name, size = 18, className }: { name: IconName; size?: number; className?: string }) {
  const Component = icons[name];
  return <Component size={size} className={className} aria-hidden="true" />;
}
