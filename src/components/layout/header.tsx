"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Menu, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
} from "@/components/ui/sheet"
import { SheetTitle, SheetHeader } from "@/components/ui/sheet"

import { ThemeToggle } from "./theme-toggle"
import { link } from "fs"

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const navItems = [
    { label: "Platform", dropdown: true },
    { label: "Solutions", dropdown: true },
    { label: "Pricing" , href: "/pricing" },
    { label: "About Us", href: "/about-us" },
    { label: "Contact Us", href: "/contact-us" },
  ]

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled
        ? "bg-background/80  shadow-lg shadow-black/5 dark:shadow-black/30"
        : "bg-transparent-100"
        }`}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-xl md:text-2xl font-bold tracking-tight">
            TruSahAI
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-base font-semibold">
          {navItems.map((item) =>
            item.dropdown ? (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger className="hover:text-primary transition">
                  {item.label}
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Overview</DropdownMenuItem>
                  <DropdownMenuItem>Features</DropdownMenuItem>
                  <DropdownMenuItem>Integrations</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.label}
                href={item.href || "#"}
                className="hover:text-primary transition"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">

          <div className="scale-110">
            <ThemeToggle/>
          </div>

          <Separator orientation="vertical" className="h-8" />

          <Button
            variant="ghost"
            className="text-base font-semibold px-5 h-11"
          >
            Login
          </Button>

          <Link href="/contact-us">
            <Button
              className="rounded-full px-8 h-11 text-base font-semibold shadow-md"
            >
              Book Demo
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-full max-w-sm p-0 flex flex-col"
            >
              {/* Accessibility Title (Hidden) */}
              <SheetHeader className="sr-only">
                <SheetTitle>Mobile Navigation Menu</SheetTitle>
              </SheetHeader>

              {/* Top */}
              <div className="px-6 pt-10 pb-6 border-b">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <span className="font-semibold text-lg">
                    TruSahAI
                  </span>
                </div>
              </div>

              {/* Nav Links */}
              <div className="flex-1 px-6 py-8 space-y-6">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href || "#"}
                    className="block text-lg font-medium hover:text-primary transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* Bottom CTA Section */}
              <div className="px-6 pb-8 pt-6 border-t space-y-4">
                <Button variant="outline" className="w-full">
                  Login
                </Button>

                <Button className="w-full rounded-full">
                  Book Demo
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}