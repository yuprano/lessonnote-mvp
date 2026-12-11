import Image from "next/image"
import Link from "next/link"
import { routes } from "@/lib/routes"

export function SiteHeader() {
  return (
    <header className="flex h-11 w-full items-center justify-between md:justify-end">
      <Link
        href={routes.profile}
        className="size-11 shrink-0 border-0 bg-transparent p-0 md:hidden"
        aria-label="프로필"
      >
        <Image
          className="block"
          src="/home/profile-empty.svg"
          alt=""
          width={44}
          height={44}
          style={{ width: 44, height: 44 }}
        />
      </Link>
      <Link
        href={routes.decorate}
        className="flex size-11 shrink-0 items-center justify-center rounded-full border-0 bg-accent p-0"
        aria-label="꾸미기"
      >
        <Image
          className="block"
          src="/home/decorate-pen.svg"
          alt=""
          width={15.8689}
          height={15.5689}
          style={{ width: 15.8689, height: 15.5689 }}
        />
      </Link>
    </header>
  )
}