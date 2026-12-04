"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FaBars } from "react-icons/fa";
import Image from "next/image";

import { useTopbarFilters } from "../context/TopbarFiltersContext";
import { LGAMap, NigeriaMap, StateMap } from "./maps";

export interface TopbarProps {
  collapsed?: boolean;
  userName?: string | null;
  onLogout?: () => void;
  title?: string;
  headerHeight?: string;
  logos?: Record<string, string | React.FC<React.SVGProps<SVGSVGElement>>>;
  state?: string[];
  onToggleSidebar?: () => void; // new
  showLogout?: boolean;
  onStateChange?: (state: string) => void;
  onYearChange?: (year: number) => void;
}

const Topbar: React.FC<TopbarProps> = ({
  collapsed,
  userName,
  onLogout,
  title = "WEE Dashboard",
  headerHeight = "h-16",
  logos = {},
  state = [],
  onToggleSidebar,
  showLogout = false,
  onStateChange,
  onYearChange,
}) => {
  // const [showConfirm, setShowConfirm] = useState(false);
  const [topBarTitle, setTopBarTitle] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  const {
    selectedState,
    selectedYear,
    setSelectedYear,
    setSelectedState,
    selectedZone,
    showConfirm,
    setShowConfirm,
    selectedCompareStates,
  } = useTopbarFilters();

  console.log("Selected Zone: ", selectedState);


  useEffect(() => {
    if (!selectedYear) return;
    setTopBarTitle(
      pathname === "/dashboard"
        ? `Dashboard`
        : pathname === "/dashboard/economic-participation"
          ? `Economic Participation`
          : pathname === "/dashboard/education-training"
            ? `Education and Training`
            : pathname === "/dashboard/sociocultural"
              ? `Sociocultural`
              : pathname === "/dashboard/health"
                ? `Health`
                : pathname === "/dashboard/political-empowerment"
                  ? `Political Empowerment`
                  : pathname === "/dashboard/score-card"
                    ? `NFG Scorecard`
                    : pathname === "/dashboard/legal"
                      ? `Legal Framework`
                      : pathname === "/dashboard/data"
                        ? `NGF Gender Dashboard`
                        : pathname === "/dashboard/nfwp-su"
                          ? `NFWP Support Unit`
                          : title
    );
  }, [selectedYear, pathname, title, onYearChange, selectedZone]);

  const years = Array.from({ length: 10 }, (_, i) => 2025 - i);

  const handleLogout = () => setShowConfirm(true);

  const confirmLogout = () => {
    setShowConfirm(false);
    if (onLogout) onLogout();
  };

  const cancelPrompt = () => setShowConfirm(false);

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const StateLogo = selectedState ? logos[selectedState] : null;

  const stateId = selectedState?.trim().toLowerCase() ===
    "federal capital territory"
    ? "abuja-federal-capital-territory"
    : selectedState
      ?.trim()
      .toLowerCase()
      .replace(/\s+/g, "-");


  return (
    <div className="sticky top-0 z-30 px-4 md:px-6 pt-3"><div className="glass-strong glass-shine rounded-3xl px-4 py-4">

      {/* GRID CONTAINER */}
      <div className="grid grid-cols-3 gap-4 items-center">

        {/* COLUMN 1 — Hamburger + Filters (Filters hidden on mobile) */}
        <div className="flex items-center gap-2">
          {onToggleSidebar && (
            <button
              onClick={onToggleSidebar}
              className="md:hidden p-2 text-gray-600 hover:bg-white/60 rounded-xl"
              aria-label="Toggle Menu"
            >
              <FaBars size={24} />
            </button>
          )}
          <div className="hidden md:flex gap-3 mx-2 flex-wrap justify-start">
            {/* State */}
            <select
              value={selectedState}
              onChange={(e) => {
                const value = e.target.value;
                setSelectedState(value);
                console.log("selectedState", value);

                onStateChange?.(value);
              }}
              className="glass-pill text-slate-800 text-sm px-4 py-2 rounded-full cursor-pointer outline-none focus:ring-2 focus:ring-emerald-400/50"
            >
              <option value="">Filter By State</option>
              {state.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {/* Year */}
            <select
              value={selectedYear}
              onChange={(e) => {
                const value = Number(e.target.value);
                setSelectedYear(value);
                onYearChange?.(value);
              }}
              className="glass-pill text-slate-800 text-sm px-4 py-2 rounded-full cursor-pointer outline-none focus:ring-2 focus:ring-emerald-400/50"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* COLUMN 2 — CENTER INFO */}
        <div className="flex flex-col items-center justify-center text-center">
          <p className="font-bold text-sm md:text-xl bg-gradient-to-r from-emerald-800 via-ngf-green to-sky-800 bg-clip-text text-transparent line-clamp-1">{topBarTitle}</p>
          <p className="text-xs md:text-base text-slate-500 italic line-clamp-1">{currentDate}</p>
        </div>

        {/* COLUMN 3 — User + Filters (Hidden on mobile) */}
        <div className="hidden md:flex flex-col items-end gap-3">
          {/* User */}
          <div className="flex items-center gap-3">
            {/* State pill */}
            <div className="flex items-center gap-2 bg-gradient-to-r from-[#0B3D17] to-[#017F01] text-white text-sm font-semibold px-3.5 py-1.5 rounded-full shadow-[0_6px_16px_-6px_rgba(11,61,23,0.45)] ring-1 ring-white/20">
              <Image
                src={'/svg/globe.svg'}
                alt={selectedState}
                width={18}
                height={18}
                className="object-contain brightness-0 invert"
              />
              {selectedState || "Select a State"}
              {selectedCompareStates.length > 0 && (
                <span className="ml-1 rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold">
                  +{selectedCompareStates.length}
                </span>
              )}
            </div>

            {/* Map tile */}
            <div className="map-crisp w-14 h-14 flex items-center justify-center bg-gradient-to-br from-[#0B3D17] to-[#017F01] border border-emerald-950/15 rounded-2xl shadow-[0_6px_16px_-6px_rgba(11,61,23,0.4)] p-1 overflow-hidden">
              {selectedCompareStates.length > 0 ? (
                <NigeriaMap
                  choroplethData={{
                    ...(selectedCompareStates.reduce((acc, s) => ({ ...acc, [s]: 2 }), {})),
                    [selectedState]: 2,
                  }}
                  colorScale={["#ffffff", "#b6e35a", "#3DFFA0"]}
                  containerStyle={{ width: "48px", height: "48px", background: "transparent" }}
                />
              ) : (
                <StateMap
                  stateId={stateId}
                  containerStyle={{ width: "48px", height: "48px", background: "transparent" }}
                  theme={{ defaultFill: "#ffffff", strokeWidth: 1 }}
                />
              )}
            </div>

            {/* {StateLogo && (
              <div className="w-12 h-12 relative bg-gray-300 rounded-2xl my-4">
                <Image
                  src={(StateLogo as any).src ?? StateLogo}
                  alt={selectedState}
                  fill
                  className="object-contain"
                />
              </div>
            )} */}

          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Topbar;
