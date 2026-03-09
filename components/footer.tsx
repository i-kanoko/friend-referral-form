import { Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card pb-8 pt-6">
      <div className="mx-auto max-w-lg px-5 text-center">
        <p className="mb-2 text-sm font-semibold text-card-foreground">
          {"株式会社ライファー"}
        </p>
        <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <Mail className="h-3.5 w-3.5" />
          <a
            href="mailto:contact@lif-er.com"
            className="underline decoration-muted-foreground/50 underline-offset-2 transition-colors hover:text-card-foreground"
          >
            {"contact@lif-er.com"}
          </a>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          {"© 2026 Lif-er Inc. All rights reserved."}
        </p>
      </div>
    </footer>
  )
}
