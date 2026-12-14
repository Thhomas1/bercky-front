"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  FileText,
  HeartHandshake,
  House,
  LogOut,
  Map as MapIcon,
  MapPin,
  Megaphone,
  User,
} from "lucide-react";
import { supabase } from "@/lib/supa";
import { useGetProfile } from "@/hooks/useGetProfile";
import type { Profile } from "@/types/user";

const links = [
  { href: "/", label: "Inicio", icon: House },
  { href: "/mapa", label: "Mapa", icon: MapIcon },
  { href: "/report", label: "Reportes", icon: FileText },
  { href: "/#refugios", label: "Refugios", icon: HeartHandshake },
  { href: "/report/create", label: "Publicar aviso", icon: Megaphone },
];

const isActive = (pathname: string, href: string) =>
  href === "/"
    ? pathname === "/"
    : !href.includes("#") &&
      (pathname === href ||
        (pathname.startsWith(`${href}/`) &&
          !pathname.startsWith("/report/create")));

const ProfileRow = ({ onLogout }: { onLogout: () => void }) => {
  const { data } = useGetProfile();
  const profile = data as Profile | undefined;
  const name = profile
    ? [profile.name, profile.lastname].filter(Boolean).join(" ")
    : "Mi perfil";

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/profile"
        className="hover:bg-muted flex min-w-0 flex-1 items-center gap-2.5 rounded-xl p-1.5 transition-colors"
      >
        <span className="bg-brand-soft text-brand relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full">
          {profile?.photo ? (
            <Image
              src={profile.photo}
              alt=""
              fill
              sizes="36px"
              className="object-cover"
            />
          ) : (
            <User className="size-[18px]" strokeWidth={2} />
          )}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-foreground truncate text-sm font-semibold">
            {name}
          </span>
          <span className="text-muted-foreground text-xs">Ver perfil</span>
        </span>
      </Link>
      <button
        type="button"
        onClick={onLogout}
        aria-label="Cerrar sesión"
        title="Cerrar sesión"
        className="text-muted-foreground hover:bg-lost-soft hover:text-lost flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors"
      >
        <LogOut className="size-[18px]" strokeWidth={1.9} />
      </button>
    </div>
  );
};

export const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [auth, setAuth] = useState<"loading" | "in" | "out">("loading");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setAuth(data.session ? "in" : "out");
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuth(session ? "in" : "out");
    });
    return () => subscription.unsubscribe();
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    queryClient.clear();
    router.refresh();
    router.push("/");
  };

  return (
    <aside className="fixed top-4 bottom-4 left-4 z-40 hidden w-[200px] flex-col rounded-[22px] border bg-white/95 p-3 shadow-[0_10px_40px_rgba(15,27,61,0.08)] backdrop-blur lg:flex">
      <div className="flex flex-col gap-2 px-2 pt-1">
        <Link
          href="/"
          className="font-display text-brand text-[26px] leading-none font-extrabold tracking-[-0.02em]"
        >
          Bercky
        </Link>
        <span className="bg-brand-soft text-brand flex items-center gap-1 self-start rounded-full px-2.5 py-1 text-[13px] font-semibold">
          <MapPin className="size-3.5" strokeWidth={2.2} />
          Bernal
        </span>
      </div>

      <nav aria-label="Principal" className="mt-5 flex flex-col gap-0.5">
        {links.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                active
                  ? "bg-brand-soft text-brand"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="size-[18px]" strokeWidth={active ? 2.2 : 1.9} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto">
        <div className="border-t pt-3">
          {auth === "in" && <ProfileRow onLogout={logout} />}
          {auth === "out" && (
            <div className="flex gap-2">
              <Link
                href="/auth/login"
                className="text-brand hover:bg-brand-soft flex h-10 flex-1 items-center justify-center rounded-xl text-sm font-semibold transition-colors"
              >
                Ingresar
              </Link>
              <Link
                href="/auth/register"
                className="bg-brand-soft text-brand flex h-10 flex-1 items-center justify-center rounded-xl text-sm font-bold"
              >
                Registrarse
              </Link>
            </div>
          )}
          {auth === "loading" && <div className="h-12" />}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
