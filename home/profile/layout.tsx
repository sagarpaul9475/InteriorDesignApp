"use client"

import type { ReactElement } from "react"

import Image from "next/image"
import Link from "next/link"

import { usePathname } from "next/navigation"

import { useAppDispatch } from "@/context/hook"

import {
  isLogin,
  togglePanel,
  vendor as vd,
} from "@/context"

import { useSelector } from "react-redux"

import { toast } from "sonner"

import {
  Button,
  buttonVariants,
} from "@/components/ui/button"

import LeftSideBar from "@/app/(designs)/layout"

export default function Layout({
  children,
}: {
  children: ReactElement
}) {
  const pathname = usePathname()

  const loginStatus = useSelector(isLogin)

  const vendor = useSelector(vd)

  const dispatch = useAppDispatch()

  if (!loginStatus) {
    toast.error(
      "Signup/Signin for checking profile!"
    )
  }

  return (
    <LeftSideBar>
      <>
        {/* COVER SECTION */}
        <section className="flex flex-col">
          <Image
            key={2}
            src={"/coverimg.png"}
            alt="cover_image"
            width={1400}
            height={300}
            className="h-[250px] w-full rounded-lg object-cover"
          />

          {loginStatus &&
            pathname !== "/profile/edit" && (
              <div className="relative -mt-16 flex items-center justify-between px-4">
                <div className="flex items-center gap-4">
                  <Image
                    src={
                      vendor?.profilePic ||
                      "/user.png"
                    }
                    alt="user"
                    width={80}
                    height={80}
                    className="h-12 w-12 rounded-full md:h-20 md:w-20"
                  />

                  <div>
                    <h1 className="text-lg font-semibold">
                      {vendor?.name}
                    </h1>

                    <p className="text-gray text-xs">
                      0 Followers
                    </p>
                  </div>
                </div>

                <Link
                  className={buttonVariants({
                    variant:
                      pathname === "/profile/edit"
                        ? "outline"
                        : "default",
                  })}
                  href={
                    pathname === "/profile/edit"
                      ? "/profile"
                      : "/profile/edit"
                  }
                >
                  {pathname === "/profile/edit"
                    ? "Cancel Edit"
                    : "Edit Profile"}
                </Link>
              </div>
            )}
        </section>

        {/* PROFILE CONTENT */}
        {loginStatus ? (
          <>
            {pathname !== "/profile/edit" && (
              <main>
                <header className="text-gray my-2 grid grid-cols-2 gap-2 md:grid-cols-4">
                  <Link
                    href={"/profile"}
                    className={`${buttonVariants({
                      variant: "secondary",
                    })} ${
                      pathname === "/profile"
                        ? "bg-secondary text-white"
                        : ""
                    }`}
                  >
                    About Me
                  </Link>

                  <Link
                    href={"/profile/work"}
                    className={`${buttonVariants({
                      variant: "secondary",
                    })} ${
                      pathname === "/profile/work"
                        ? "bg-secondary text-white"
                        : ""
                    }`}
                  >
                    Work
                  </Link>

                  <Link
                    href={"/profile/liked-shot"}
                    className={`${buttonVariants({
                      variant: "secondary",
                    })} ${
                      pathname ===
                      "/profile/liked-shot"
                        ? "bg-secondary text-white"
                        : ""
                    }`}
                  >
                    Liked Shots
                  </Link>

                  <Link
                    href={"/profile/collection"}
                    className={`${buttonVariants({
                      variant: "secondary",
                    })} ${
                      pathname ===
                      "/profile/collection"
                        ? "bg-secondary text-white"
                        : ""
                    }`}
                  >
                    Collections
                  </Link>
                </header>

                <p className="border-gray mb-4 w-full border-b" />
              </main>
            )}

            {children}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <h1 className="text-gray mt-8 text-center">
              Login/Signup to access messages! or
              go back to{" "}
              <Link
                href="/designs"
                className="text-primary underline"
              >
                Designs
              </Link>
            </h1>

            <div className="mt-4 flex gap-4">
              <Button className="rounded bg-primary px-4 py-2">
                Sign up
              </Button>

              <Button className="rounded bg-secondary px-4 py-2">
                Sign in
              </Button>
            </div>
          </div>
        )}
      </>
    </LeftSideBar>
  )
}