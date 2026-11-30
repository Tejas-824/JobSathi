import Link from "next/link";
import {
  Menu,
  FileText,
  PenLine,
  ShieldAlert,
  ScrollText,
  GitBranch,
  ClipboardList,
} from "lucide-react";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { checkUser } from "@/lib/checkUser";

const links = [
  { href: "/scam-checker", label: "Scam Checker", icon: ShieldAlert },
  { href: "/offer-explainer", label: "Offer Explainer", icon: ScrollText },
  { href: "/github-reviewer", label: "GitHub Review", icon: GitBranch },
  { href: "/resume", label: "Resume", icon: FileText },
  { href: "/ai-cover-letter", label: "Cover Letter", icon: PenLine },
  { href: "/tracker", label: "Tracker", icon: ClipboardList },
];

export default async function Header() {
  await checkUser();

  return (
    <header className="fixed top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-extrabold tracking-tight">
          Job<span className="text-primary">Sathi</span>
        </Link>

        <SignedIn>
          <div className="hidden items-center gap-1 lg:flex">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {label}
              </Link>
            ))}
          </div>
        </SignedIn>

        <div className="flex items-center gap-2">
          <SignedIn>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {links.map(({ href, label, icon: Icon }) => (
                  <DropdownMenuItem key={href} asChild>
                    <Link href={href} className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      {label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <UserButton
              appearance={{ elements: { avatarBox: "h-9 w-9" } }}
              fallbackRedirectUrl="/"
            />
          </SignedIn>

          <SignedOut>
            <SignInButton>
              <Button>Sign in</Button>
            </SignInButton>
          </SignedOut>
        </div>
      </nav>
    </header>
  );
}