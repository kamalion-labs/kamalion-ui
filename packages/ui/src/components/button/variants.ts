import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    // Base
    "button",
    // Alignment
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    // Typography: the weight is in each variant (accent takes the theme's), because the class
    // merger does not see `font-(--token)` as overriding `font-medium`.
    // Theme customization
    "rounded-(--button-radius)",
    // Animations
    "transition-all duration-150 ease-out active:scale-[0.98]",
    // Focus / disabled
    "outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:ring-offset-2 focus-visible:ring-offset-(--color-surface-panel)",
    "disabled:pointer-events-none disabled:opacity-50",
    "cursor-pointer",
  ],
  {
    variants: {
      variant: {
        solid:
          "font-medium bg-(--button-solid-bg) text-(--button-solid-fg) hover:bg-(--button-solid-bg-hover) active:bg-(--button-solid-bg-active)",
        // The screen's main action, one per region. Its own tokens, so a theme can keep solid
        // neutral and still give this one the brand colour.
        accent:
          "font-(--button-accent-weight) bg-(--button-accent-bg) text-(--button-accent-fg) hover:bg-(--button-accent-bg-hover) active:bg-(--button-accent-bg-active)",
        soft: "font-medium bg-(--button-soft-bg) text-(--button-soft-fg) hover:bg-(--button-soft-bg-hover)",
        outline:
          "font-medium border border-(--button-outline-border) text-(--button-outline-fg) hover:bg-(--button-outline-bg-hover)",
        ghost:
          "font-medium text-(--button-ghost-fg) hover:bg-(--button-ghost-bg-hover)",
        danger:
          "font-medium bg-(--button-danger-bg) text-(--button-danger-fg) hover:bg-(--button-danger-bg-hover)",
        glass:
          "font-medium border border-(--color-border) bg-(--color-surface-panel-muted)/70 text-(--color-foreground-muted) backdrop-blur-md hover:bg-(--color-surface-panel) hover:text-(--color-foreground) hover:border-(--color-border-hover) hover:shadow-(--shadow-floating)",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10 p-0 rounded-(--radius-pill)",
        "icon-sm": "h-8 w-8 p-0 rounded-(--radius-pill)",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "md",
    },
  },
);
