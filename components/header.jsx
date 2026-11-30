import React from "react";
import { Button } from "./ui/button";
import {
  PenBox,
  LayoutDashboard,
  FileText,
  ChevronDown,
  StarsIcon,
  ShieldAlert,
  ScrollText,
  GitBranch,
  ClipboardList,
} from "lucide-react";
import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { checkUser } from "@/lib/checkUser";

export default async function Header() {
  await checkUser();

  return (
    <header className="fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
   <Link href="/" className="text-2xl font-bold gradient-title">
  JobSathi
</Link>

        {/* Action Buttons */}
         <div className="flex items-center space-x-2 md:space-x-4">
          
          <SignedIn>
            {/* Dashboard Button */}
            <Link href="/dashboard" className="flex items-center gap-2">
              <Button
                variant="outline"
                className="hidden md:inline-flex items-center gap-2 border-gray-300 text-gray-800 hover:border-blue-500 hover:text-blue-600 transition-colors duration-200"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Button>
              <Button
                variant="ghost"
                className="md:hidden w-10 h-10 p-0 text-gray-800 hover:text-blue-600 transition-colors duration-200"
              >
                <LayoutDashboard className="h-4 w-4" />
              </Button>
            </Link>

            {/* Growth Tools Dropdown */}
            <div className="relative">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="flex items-center gap-2 border border-gray-300 text-gray-800 hover:border-blue-500 hover:text-blue-600 transition-all duration-200">
                    <StarsIcon className="h-4 w-4" />
                    <span className="hidden md:block">Growth Tools</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  className="w-48 bg-white border border-gray-200 shadow-lg rounded-md"
                >
                  <DropdownMenuItem asChild>
                    <Link href="/resume" className="flex items-center gap-2 text-gray-800 hover:text-blue-600">
                      <FileText className="h-4 w-4" />
                      Resume Lab
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/ai-cover-letter" className="flex items-center gap-2 text-gray-800 hover:text-blue-600">
                      <PenBox className="h-4 w-4" />
                      Cover Letter
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
  <Link href="/scam-checker" className="flex items-center gap-2 text-gray-800 hover:text-blue-600">
    <ShieldAlert className="h-4 w-4" />
    Scam Checker
  </Link>
</DropdownMenuItem>
<DropdownMenuItem asChild>
  <Link href="/offer-explainer" className="flex items-center gap-2 text-gray-800 hover:text-blue-600">
    <ScrollText className="h-4 w-4" />
    Offer Explainer
  </Link>
</DropdownMenuItem>
<DropdownMenuItem asChild>
  <Link href="/github-reviewer" className="flex items-center gap-2 text-gray-800 hover:text-blue-600">
    <GitBranch className="h-4 w-4" />
    GitHub Reviewer
  </Link>
</DropdownMenuItem>
<DropdownMenuItem asChild>
  <Link href="/tracker" className="flex items-center gap-2 text-gray-800 hover:text-blue-600">
    <ClipboardList className="h-4 w-4" />
    Application Tracker
  </Link>
</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </SignedIn>

          {/* Sign In Button */}
           <SignedOut>
            <SignInButton>
              <Button
                variant="outline"
                className="border-gray-300 text-gray-800 hover:border-blue-500 hover:text-blue-600 transition-colors duration-200"
              >
                Sign In
              </Button>
            </SignInButton>
          </SignedOut>

          {/* User Avatar */}
           <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10 rounded-full border border-gray-200",
                  userButtonPopoverCard: "shadow-xl",
                  userPreviewMainIdentifier: "font-semibold",
                },
              }}
              fallbackRedirectUrl="/"
            />
          </SignedIn>
        </div>
      </nav>
    </header>
  );
}
