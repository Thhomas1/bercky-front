"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supa";

export const Navbar = () => {
  const router = useRouter();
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
    <header className="border-border bg-background/80 sticky top-0 z-40 border-b backdrop-blur-md lg:hidden">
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
        {!isLoading && (
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Cerrar sesión"
                className="text-muted-foreground hover:bg-lost-soft hover:text-destructive flex items-center justify-center rounded-full p-2 transition-colors"
              >
                <LogOut className="h-5 w-5" strokeWidth={1.75} />
              </button>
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
