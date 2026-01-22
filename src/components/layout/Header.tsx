"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Menu, Scale } from "lucide-react";

const practiceAreas = [
  { title: "Misdiagnosis", href: "/practice-areas/misdiagnosis", description: "When doctors fail to correctly identify your condition" },
  { title: "Surgical Errors", href: "/practice-areas/surgical-errors", description: "Mistakes made during surgical procedures" },
  { title: "Nursing Home Negligence", href: "/practice-areas/nursing-home-negligence", description: "Abuse and neglect in care facilities" },
  { title: "Birth Injuries", href: "/practice-areas/birth-injuries", description: "Injuries to mother or child during delivery" },
  { title: "Wrongful Death", href: "/practice-areas/wrongful-death", description: "Fatal medical negligence cases" },
  { title: "Medication Errors", href: "/practice-areas/medication-errors", description: "Wrong drugs, dosages, or dangerous interactions" },
  { title: "Anesthesia Errors", href: "/practice-areas/anesthesia-errors", description: "Mistakes during anesthesia administration" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Scale className="h-8 w-8 text-accent" />
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-primary">The Juris Law Firm</span>
            <span className="text-[10px] text-muted-foreground tracking-widest uppercase">Medical Malpractice Attorneys</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent">Practice Areas</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[500px] gap-3 p-4 md:grid-cols-2">
                    {practiceAreas.map((area) => (
                      <li key={area.href}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={area.href}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none">{area.title}</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              {area.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            About
          </Link>
          <Link href="/blog" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Blog
          </Link>
          <Link href="/resources" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Resources
          </Link>
          <Link href="/contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Button asChild className="gradient-accent text-primary-foreground font-semibold">
            <Link href="/free-consultation">Free Consultation</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <nav className="flex flex-col gap-4 mt-8">
              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Practice Areas</h3>
                {practiceAreas.map((area) => (
                  <Link
                    key={area.href}
                    href={area.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {area.title}
                  </Link>
                ))}
              </div>
              <div className="border-t pt-4 space-y-3">
                <Link
                  href="/about"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 font-medium hover:text-accent transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/blog"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 font-medium hover:text-accent transition-colors"
                >
                  Blog
                </Link>
                <Link
                  href="/resources"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 font-medium hover:text-accent transition-colors"
                >
                  Resources
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 font-medium hover:text-accent transition-colors"
                >
                  Contact
                </Link>
              </div>
              <Button asChild className="mt-4 gradient-accent text-primary-foreground font-semibold">
                <Link href="/free-consultation" onClick={() => setIsOpen(false)}>
                  Free Consultation
                </Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
