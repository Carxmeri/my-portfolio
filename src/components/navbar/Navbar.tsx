"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import Link from "next/link";
import { Check, Globe2, Menu, Moon, Sun, SunMoon, X } from "lucide-react";
import { translate } from "@/lib/i18n";
import { useSitePreferences } from "@/components/SitePreferencesProvider";

const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About me" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact me" }
];

export default function Navbar() {
    const [scrolling, setScrolling] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const navActionsRef = useRef<HTMLDivElement>(null);
    const { locale, setLocale, theme, setTheme } = useSitePreferences();
    const languageLabel = translate(locale, "Choose language");
    const themeLabel = translate(locale, "Choose theme");

    useEffect(() => {
        const handleScroll = () => {
            setScrolling(window.scrollY > 40);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handlePointerDown = (event: PointerEvent) => {
            const navActions = navActionsRef.current;
            if (!navActions) return;
            if (event.target instanceof Node && navActions.contains(event.target)) return;

            navActions.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((menu) => {
                menu.open = false;
            });
        };

        document.addEventListener("pointerdown", handlePointerDown);
        return () => document.removeEventListener("pointerdown", handlePointerDown);
    }, []);

    return (
        <nav
            aria-label={translate(locale, "Primary navigation")}
            className={`site-nav${scrolling || menuOpen ? " site-nav--scrolled" : " site-nav--home"}`}
        >
            <div className="nav-inner">
                <Logo />
                <ul className="nav-links">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                            >
                                {translate(locale, link.label)}
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="nav-actions" ref={navActionsRef}>
                    <details className="nav-control" name="site-preferences">
                        <summary
                            aria-label={languageLabel}
                            className="nav-control-trigger"
                            title={languageLabel}
                        >
                            <Globe2 aria-hidden="true" size={18} />
                        </summary>
                        <div aria-label={languageLabel} className="nav-control-menu" role="group">
                            {(["en", "th"] as const).map((option) => (
                                <button
                                    aria-pressed={locale === option}
                                    className="nav-control-option"
                                    key={option}
                                    onClick={(event) => {
                                        setLocale(option);
                                        event.currentTarget.closest("details")?.removeAttribute("open");
                                    }}
                                    type="button"
                                >
                                    <span>{option === "en" ? "English" : "ไทย"}</span>
                                    {locale === option && <Check aria-hidden="true" size={15} />}
                                </button>
                            ))}
                        </div>
                    </details>
                    <details className="nav-control" name="site-preferences">
                        <summary
                            aria-label={themeLabel}
                            className="nav-control-trigger"
                            title={themeLabel}
                        >
                            {theme === "light" ? (
                                <Sun aria-hidden="true" size={18} />
                            ) : theme === "dark" ? (
                                <Moon aria-hidden="true" size={18} />
                            ) : (
                                <SunMoon aria-hidden="true" size={18} />
                            )}
                        </summary>
                        <div aria-label={themeLabel} className="nav-control-menu" role="group">
                            {(["light", "dark", "system"] as const).map((option) => (
                                <button
                                    aria-pressed={theme === option}
                                    className="nav-control-option"
                                    key={option}
                                    onClick={(event) => {
                                        setTheme(option);
                                        event.currentTarget.closest("details")?.removeAttribute("open");
                                    }}
                                    type="button"
                                >
                                    <span>{translate(locale, option[0].toUpperCase() + option.slice(1))}</span>
                                    {theme === option && <Check aria-hidden="true" size={15} />}
                                </button>
                            ))}
                        </div>
                    </details>
                </div>
                <button
                    className="nav-menu-button"
                    type="button"
                    aria-label={translate(locale, menuOpen ? "Close navigation menu" : "Open navigation menu")}
                    aria-controls="mobile-navigation"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    {menuOpen ? <X size={21} /> : <Menu size={21} />}
                </button>
            </div>
            <div
                id="mobile-navigation"
                className={`mobile-menu${menuOpen ? " mobile-menu--open" : ""}`}
            >
                {navLinks.map((link, index) => (
                    <Link
                        href={link.href}
                        key={link.href}
                        onClick={() => setMenuOpen(false)}
                    >
                        <span>0{index + 1}</span>{translate(locale, link.label)}<span>↗</span>
                    </Link>
                ))}
            </div>
        </nav>
    );
}