"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import useToggleState from "@lib/hooks/use-toggle-state"
import { ArrowRightMini, XMark } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { clx } from "@modules/common/components/ui"
import { usePathname } from "next/navigation"
import { Fragment } from "react"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"
import { Locale } from "@lib/data/locales"

const SideMenuItems = {
  Home: "/",
  Loja: "/store",
  Galeria: "/gallery",
  Conta: "/account",
  Carrinho: "/cart",
}

// Pathnames look like `/dk/store`, so the first segment is the country code.
const isActiveLink = (pathname: string, href: string) => {
  if (href === "/") {
    return /^\/[^/]+\/?$/.test(pathname)
  }
  return pathname.split("/")[2] === href.slice(1)
}

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
}

const SideMenu = ({ regions, locales, currentLocale }: SideMenuProps) => {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()
  const pathname = usePathname()

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="group relative h-full flex items-center gap-x-2 font-medium transition-all ease-out duration-200 focus:outline-none hover:text-ui-fg-base"
                >
                  <span className="flex flex-col gap-y-[5px]" aria-hidden="true">
                    <span className="block h-[2px] w-5 rounded-full bg-current transition-all duration-200 group-hover:w-4" />
                    <span className="block h-[2px] w-4 rounded-full bg-current transition-all duration-200 group-hover:w-5" />
                  </span>
                  Menu
                </Popover.Button>
              </div>

              <Transition
                show={open}
                as={Fragment}
                enter="transition-opacity ease-out duration-200"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="transition-opacity ease-in duration-150"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <div
                  className="fixed inset-0 z-[50] bg-[#111827]/40 backdrop-blur-sm"
                  onClick={close}
                  data-testid="side-menu-backdrop"
                />
              </Transition>

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-300"
                enterFrom="-translate-x-full"
                enterTo="translate-x-0"
                leave="transition ease-in duration-200"
                leaveFrom="translate-x-0"
                leaveTo="-translate-x-full"
              >
                <PopoverPanel className="fixed inset-y-0 left-0 z-[51] flex w-[min(92vw,420px)] flex-col bg-white text-sm text-[#111827] shadow-2xl">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex h-full flex-col"
                  >
                    <div
                      className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 px-6"
                      id="xmark"
                    >
                      <span className="flex items-center gap-x-2 text-base font-semibold uppercase tracking-wide">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#111827]" />
                        Bellypet
                      </span>
                      <button
                        data-testid="close-menu-button"
                        onClick={close}
                        aria-label="Close menu"
                        className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111827]"
                      >
                        <XMark />
                      </button>
                    </div>

                    <nav className="flex-1 overflow-y-auto px-4 py-6">
                      <ul className="flex flex-col gap-y-2">
                        {Object.entries(SideMenuItems).map(([name, href]) => {
                          const active = isActiveLink(pathname ?? "", href)
                          return (
                            <li key={name}>
                              <LocalizedClientLink
                                href={href}
                                className={clx(
                                  "group flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold leading-7 transition-colors duration-150 sm:text-lg",
                                  active
                                    ? "bg-[#111827] text-white"
                                    : "hover:bg-gray-100"
                                )}
                                onClick={close}
                                data-testid={`${name.toLowerCase()}-link`}
                              >
                                {name}
                                <ArrowRightMini
                                  className={clx(
                                    "transition-all duration-150",
                                    active
                                      ? "opacity-100"
                                      : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                                  )}
                                />
                              </LocalizedClientLink>
                            </li>
                          )
                        })}
                      </ul>
                    </nav>

                    <div className="flex shrink-0 flex-col gap-y-3 border-t border-gray-200 px-6 py-5">
                      {!!locales?.length && (
                        <div
                          className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white px-4 py-2 shadow-sm"
                          onMouseEnter={languageToggleState.open}
                          onMouseLeave={languageToggleState.close}
                        >
                          <LanguageSelect
                            toggleState={languageToggleState}
                            locales={locales}
                            currentLocale={currentLocale}
                          />
                          <ArrowRightMini
                            className={clx(
                              "transition-transform duration-150",
                              languageToggleState.state ? "-rotate-90" : ""
                            )}
                          />
                        </div>
                      )}
                      <div
                        className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white px-4 py-2 shadow-sm"
                        onMouseEnter={countryToggleState.open}
                        onMouseLeave={countryToggleState.close}
                      >
                        {regions && (
                          <CountrySelect
                            toggleState={countryToggleState}
                            regions={regions}
                          />
                        )}
                        <ArrowRightMini
                          className={clx(
                            "transition-transform duration-150",
                            countryToggleState.state ? "-rotate-90" : ""
                          )}
                        />
                      </div>
                      <p className="pt-1 text-xs text-gray-500">
                        © {new Date().getFullYear()} BELLYPET. Todos os direitos
                        reservados.
                      </p>
                    </div>
                  </div>
                </PopoverPanel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu
