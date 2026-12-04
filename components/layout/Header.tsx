import Link from "next/link";
import Image from "next/image";
import { navigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#05070d]/90 backdrop-blur-2xl">
      <Container className="relative flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 rounded-lg font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">
          <Image src="/logo-icon.png" alt="" width={38} height={38} className="rounded-xl ring-1 ring-white/15" />
          <span className="flex flex-col leading-tight"><span className="text-sm font-extrabold tracking-tight">{siteConfig.name}</span><span className="mt-1 text-[9px] font-bold uppercase tracking-[.22em] text-slate-500">Media, made simple</span></span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navigation.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-cyan-200">{n.name}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button href="/downloads" className="hidden !py-2 md:inline-flex">Download</Button>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
