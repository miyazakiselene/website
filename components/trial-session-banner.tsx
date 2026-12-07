import Image from "next/image"
import Link from "next/link"
import { ExternalLink, Instagram } from "lucide-react"
import { AnimatedSection } from "@/components/animated-section"

const INSTAGRAM_URL = "https://www.instagram.com/2026.selene/"

export function TrialSessionBanner() {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fadeInUp" className="mx-auto max-w-2xl">
          <Link
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-3xl border-2 border-primary/40 shadow-xl shadow-primary/10 transition-transform duration-300 hover:scale-[1.01]"
          >
            <div className="relative aspect-square w-full">
              <Image
                src="/trial-session-poster.jpg"
                alt="令和9年度 宮崎SELENE U14 体験会開催！開催日・会場などの詳細は公式Instagramでお知らせします。"
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 px-5 py-4 text-base font-bold text-white">
              <Instagram className="h-5 w-5 shrink-0" />
              開催日・会場の詳細はInstagramで発表します
              <ExternalLink className="h-4 w-4 shrink-0" />
            </div>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
