"use client";

import Link from 'next/link';
import {
  ShoppingBag,
  User,
  Menu,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { CartSheet } from '../cart-sheet';
import { useCart } from '@/hooks/use-cart';

const navLinks = [
  { href: '/#services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/book', label: 'Book Now' },
];

export function Header() {
  const { items } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary-foreground" />
          <span className="font-headline text-xl font-bold text-primary-foreground">
            Glow & Grace
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CartSheet>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingBag />
              <span className="sr-only">Shopping Cart</span>
              {totalItems > 0 && (
                <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs text-accent-foreground">
                  {totalItems}
                </span>
              )}
            </Button>
          </CartSheet>

          <Button asChild variant="ghost" size="icon">
            <Link href="/login">
              <User />
              <span className="sr-only">User Account</span>
            </Link>
          </Button>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="grid gap-4 py-6">
                  <Link href="/" className="flex items-center gap-2">
                     <Sparkles className="h-6 w-6 text-primary-foreground" />
                    <span className="font-headline text-xl font-bold text-primary-foreground">
                      Glow & Grace
                    </span>
                  </Link>
                  {navLinks.map(link => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex w-full items-center py-2 text-lg font-medium"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
