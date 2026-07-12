import { NavLink } from "react-router-dom";
import { mobileNavigation } from "@/config/navigation";
import { cn } from "@/components/ui/utils";

export function MobileNav() {
  return (
    <nav
      className="
      fixed
      bottom-0
      left-0
      right-0
      z-50
      border-t
      border-zinc-800
      bg-zinc-950/90
      backdrop-blur-xl
      pb-[env(safe-area-inset-bottom)]
      md:hidden
      "
    >
      <div className="grid grid-cols-5 gap-1 p-2">

        {mobileNavigation.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}

            className={({ isActive }) =>
              cn(
                "flex h-16 flex-col items-center justify-center rounded-xl transition-all duration-200 active:scale-90",

                isActive
                  ? "bg-white text-black shadow-lg"
                  : "text-zinc-400 hover:bg-zinc-800"
              )
            }
          >
            <item.icon size={22} />

            <span className="mt-1 text-[11px] font-semibold">
              {item.label}
            </span>

          </NavLink>

        ))}

      </div>
    </nav>
  );
}