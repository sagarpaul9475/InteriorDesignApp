"use client"

import type { ReactElement } from "react"
import React from "react"

import Image from "next/image"
import Link from "next/link"

import { usePathname } from "next/navigation"

import {
  useAppDispatch,
  useAppSelector,
} from "@/context/hooks"

import {
  isLogin,
  setLogout,
  togglePanel,
  vendor as vd,
} from "@/context"

import {
  EXCLUDE_PATHS,
  START_WITH_PATHS,
} from "@/utils/dummy"

import clsx from "clsx"

import { toast } from "sonner"

import { vendorLogout } from "@/lib/actions/vendor.actions"

import { Icons } from "@/components/icons"

import DesignNav from "./design-nav"

type Props = {
  children?: React.ReactNode
  way?: "without" | "with"
}

export default function LeftSideBar({
  children,
  way,
}: Props): ReactElement {
  const dispatch = useAppDispatch()

  const vendor = useAppSelector(vd)

  const pathname = usePathname()

  const loginStatus = useAppSelector(isLogin)

  const logoutHandler = async () => {
    try {
      const data = await vendorLogout()

      if (data.error) {
        return toast.error(data.error)
      }

      toast.success("Logout Successfully!")

      dispatch(setLogout())
    } catch (error: any) {
      toast.error(error?.message)

      console.log("Some Error!", error)
    }
  }

  // Hide sidebar for add blogs page
  if (pathname.startsWith("/blogs/add")) {
    return <>{children}</>
  }

  return (
    <>
      {/* SIDEBAR */}
      <aside className="fixed hidden h-screen md:flex">
        {/* LEFT ICON BAR */}
        <div className="flex h-screen w-[60px] flex-col items-center justify-between border-r border-gray-700 py-4">
          <div className="flex flex-col items-center gap-6">
            <Link href="/">
              <Image
                src={"/interio.png"}
                alt="interio logo"
                height={40}
                width={40}
              />
            </Link>

            <Link href="/designs">
              <Icons.AiFillAppstore size={24} />
            </Link>

            <Link href="/profile">
              <Icons.AiOutlineUser size={24} />
            </Link>

            <button
              onClick={() =>
                dispatch(togglePanel("invite"))
              }
            >
              <Icons.HiOutlineMail size={24} />
            </button>

            <button
              onClick={() =>
                dispatch(togglePanel("collection"))
              }
            >
              <Icons.FiFolderMinus size={24} />
            </button>

            <p className="border-gray w-[2vw] border"></p>

            <button title="Coming Soon!">
              <Icons.FiSettings size={24} />
            </button>

            <div className="cursor-pointer">
              {loginStatus && (
                <Icons.BiLogOut
                  size={24}
                  onClick={logoutHandler}
                />
              )}
            </div>
          </div>

          {/* PROFILE IMAGE */}
          {loginStatus && (
            <Link
              href="/profile"
              className="absolute bottom-4"
            >
              <Image
                src={vendor?.profilePic || "/user.png"}
                alt="profile"
                height={40}
                width={40}
                className="h-10 w-10 rounded-full object-fill"
              />
            </Link>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div className="bluebg hidden h-screen w-[220px] flex-col gap-4 p-4 lg:flex">
          {/* USER INFO */}
          <div className="mt-3 w-[200px]">
            {/* ?.split(' ')[0] */}
            <h3 className="font-sm font-medium">
              Hello {vendor?.name || "Guest"}
            </h3>

            <p className="text-light text-xs">
              Check out your dashboard
            </p>
          </div>

          {/* DESIGNS */}
          <Link
            href="/designs"
            className={clsx(
              {
                "bg-secondary/70 text-white":
                  pathname === "/designs",
              },
              "flex w-[200px] items-center gap-x-2 rounded-lg p-3 transition-all"
            )}
          >
            <Icons.HiOutlinePhotograph size={24} />

            <div>
              <h3 className="font-sm font-medium">
                10k+
              </h3>

              <p className="text-light text-xs">
                Inspirations
              </p>
            </div>
          </Link>

          {/* WORK */}
          <div
            className={clsx(
              {
                "bg-secondary text-white":
                  pathname === "/suitcase",
              },
              "flex w-[200px] items-center gap-x-2 rounded-lg p-3"
            )}
          >
            <Icons.RiSuitcaseLine size={24} />

            <div>
              <h3 className="font-sm font-medium">
                123+
              </h3>

              <p className="text-light text-xs">
                Find Work <br /> (coming soon)
              </p>
            </div>
          </div>

          {/* HIRE DESIGNER */}
          <div
            className={clsx(
              {
                "bg-secondary text-white":
                  pathname === "/users",
              },
              "flex w-[200px] items-center gap-x-2 rounded-lg p-3"
            )}
          >
            <Icons.AiOutlineUser size={24} />

            <div>
              <h3 className="font-sm font-medium">
                104+
              </h3>

              <p className="text-light text-xs">
                Hire Designer <br /> (coming soon)
              </p>
            </div>
          </div>

          {/* CHAT */}
          <Link
            href={`/profile/chat?v_id=${vendor?._id}`}
            className={clsx(
              {
                "bg-secondary text-white":
                  pathname === "/profile/chat",

                "pointer-events-none":
                  !loginStatus,
              },
              "flex w-[200px] items-center gap-x-2 rounded-lg p-3"
            )}
          >
            <Icons.BsChatDots size={24} />

            <div>
              {loginStatus ? (
                <>
                  <h3 className="font-sm font-medium">
                    5+
                  </h3>

                  <p className="text-light text-xs">
                    Project messages
                  </p>
                </>
              ) : (
                <p className="text-light text-sm">
                  Login to chat
                </p>
              )}
            </div>
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div
        className={clsx(
          {
            "px-4 pt-4 text-white sm:px-8 md:pt-8 xl:px-10":
              way === "with",
          },
          "px-4 py-8 text-white sm:px-8 md:ml-[65px] md:pt-8 lg:ml-[280px]"
        )}
      >
        {!EXCLUDE_PATHS.includes(pathname) &&
          !START_WITH_PATHS.some((path) =>
            pathname.startsWith(path)
          ) && <DesignNav />}

        {children}
      </div>
    </>
  )
}