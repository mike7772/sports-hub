import { useState } from "react";
import { TOP_NAV_ITEMS } from "../constants/fixtures";
import { COUNTRY_OPTIONS, SEASON_RANGES } from "../constants/topNavigation";
import englandIcon from "../assets/england.svg";
import footballIcon from "../assets/football.svg";
import logo from "../assets/logo.svg";
import worldIcon from "../assets/world.svg";
import menuIcon from "../assets/menu.svg";
import flagIcon from "../assets/flag.svg";
import { Dropdown } from "./Dropdown";

export function TopNavigation() {
  const [activeNavItem, setActiveNavItem] = useState("Matches");

  return (
    <header className="sticky top-0 z-20 border-b border-fuchsia-500/20 bg-[#6D00FF] px-4 py-1 shadow-lg shadow-[#0b1027]/40 md:px-6 [font-family:'Poppins',sans-serif] text-white">
      <div className="mx-auto flex w-full items-center justify-between gap-2">
        <div className="flex items-center gap-5">
          <img src={logo} alt="Sports Hub logo" className="h-[56px] w-[82px] md:h-[60px] md:w-[200px]" />

          <nav className="hidden mt-2 items-center gap-6 text-sm md:flex">
            {TOP_NAV_ITEMS.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setActiveNavItem(item)}
                aria-current={activeNavItem === item ? "page" : undefined}
                className={
                  activeNavItem === item
                    ? "relative pb-2 text-cyan-300 after:absolute after:left-0 after:right-0 after:-bottom-2 after:h-[2px] after:rounded-full after:bg-cyan-300"
                    : "pb-2 text-white/85 hover:text-white"
                }
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <span className="rounded-full inline-flex">
            <img src={footballIcon} alt="Football" className="h-[24px] w-[24px] md:h-[40px] md:w-[40px]" />
          </span>
          <span className="rounded-full inline-flex">
            <img src={worldIcon} alt="World" className="h-[24px] w-[24px] md:h-[40px] md:w-[40px]" />
          </span>
          <span className="rounded-full inline-flex md:hidden">
            <img src={englandIcon} alt="England" className="h-[24px] w-[24px] md:h-[40px] md:w-[40px]" />
          </span>
          <Dropdown
            options={COUNTRY_OPTIONS}
            defaultValue="premier_league"
            ariaLabel="Select region"
            className="hidden md:inline-flex"
          />
          <Dropdown options={SEASON_RANGES} defaultValue="2024/25" ariaLabel="Select season year range"  />
          <button type="button" className=" w-[32px] h-[32px] text-white md:hidden">
            <img src={menuIcon} alt="Menu" className="h-[32px] w-[32px]" />
          </button>
          <span className="rounded-full inline-flex hidden md:inline-flex">
            <img src={flagIcon} alt="GB" className="md:h-[40px] md:w-[40px]" />
          </span>
        </div>
      </div>
    </header>
  );
}
