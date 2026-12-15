"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supa";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/mapa", label: "Mapa" },
  { href: "/report", label: "Reportes" },
  { href: "/report/create", label: "Publicar aviso" },
];

const isActive = (pathname: string, href: string) =>
  href === "/"
    ? pathname === "/"
    : pathname === href ||
      (pathname.startsWith(`${href}/`) &&
        !links.some(
          (l) =>
            l.href !== href &&
            pathname.startsWith(l.href) &&
            l.href.length > href.length,
        ));

export const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setIsLoggedIn(!!session);
      setIsLoading(false);
    };
    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const handleLogout = async () => {
    // chau sesion en supa y borra la cookie automáticamente
    await supabase.auth.signOut();

    router.refresh();
    router.push("/");
  };

  return (
    <header className="border-border bg-background/80 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8 sm:py-4">
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <Link
            href="/"
            className="font-display text-brand text-[27px] font-extrabold tracking-[-0.02em] sm:text-3xl"
          >
            Bercky
          </Link>
          <span className="bg-brand-soft text-brand flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[13px] font-semibold">
            <MapPin className="size-3.5" strokeWidth={2.2} />
            Bernal
          </span>
        </div>
        <nav
          aria-label="Principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {links.map(({ href, label }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`rounded-xl px-3.5 py-2 text-[15px] font-semibold transition-colors ${
                  active
                    ? "bg-brand-soft text-brand"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        {!isLoading && (
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <Link
                  href="/profile"
                  className="text-muted-foreground hover:text-foreground hidden rounded-xl px-3 py-2 text-[15px] font-semibold transition-colors lg:block"
                >
                  Mi perfil
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-muted-foreground hover:bg-lost-soft hover:text-destructive hidden rounded-xl px-3 py-2 text-[15px] font-semibold transition-colors lg:block"
                >
                  Salir
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Cerrar sesión"
                  className="text-muted-foreground hover:bg-lost-soft hover:text-destructive flex items-center justify-center rounded-full p-2 transition-colors lg:hidden"
                >
                  <LogOut className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/auth/login">
                  <Button
                    variant="ghost"
                    className="text-brand rounded-xl px-3 text-[15px] tracking-normal normal-case"
                  >
                    Ingresar
                  </Button>
                </Link>
                <Link href="/auth/register" className="hidden sm:block">
                  <Button className="rounded-xl text-[15px] tracking-normal normal-case">
                    Registrarse
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
