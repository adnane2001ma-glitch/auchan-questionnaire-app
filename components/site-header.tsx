import Image from "next/image"

export function SiteHeader() {
  return (
    <header className="w-full">
      <div className="relative w-full overflow-hidden rounded-b-2xl border-b border-border bg-black">
        <Image
          src="/auchan-header.png"
          alt="Auchan Questionnaire — Partagez votre expérience et aidez-nous à nous améliorer"
          width={1600}
          height={500}
          priority
          className="mx-auto h-auto w-full max-w-3xl object-contain"
        />
      </div>
    </header>
  )
}
