"use client"

import { useState, useRef } from "react"
import { getCurseForName, getReferenceNumber } from "@/data/curses"
import HatBanner from "@/components/HatBanner"

export default function Home() {
  const [name, setName] = useState("")
  const [cursedName, setCursedName] = useState<string | null>(null)
  const [showCertificate, setShowCertificate] = useState(false)
  const [isStamping, setIsStamping] = useState(false)
  const certificateRef = useRef<HTMLDivElement>(null)

  const curse = cursedName ? getCurseForName(cursedName) : null
  const refNumber = cursedName ? getReferenceNumber(cursedName) : null

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return

    setCursedName(name.trim())
    setShowCertificate(false)
    setIsStamping(false)

    // Stagger the reveal for dramatic effect
    requestAnimationFrame(() => {
      setShowCertificate(true)
      setTimeout(() => {
        setIsStamping(true)
        setTimeout(() => {
          certificateRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
        }, 100)
      }, 600)
    })
  }

  function handleReset() {
    setShowCertificate(false)
    setIsStamping(false)
    setCursedName(null)
    setName("")
  }

  const today = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50">
      <HatBanner />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 sm:py-20">
        {/* Header */}
        <div className="text-center mb-10 max-w-md">
          <p className="text-[10px] sm:text-xs tracking-[0.3em] text-zinc-400 uppercase mb-3">
            The Department of
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900 mb-3">
            Mild Inconveniences
          </h1>
          <p className="text-zinc-500 text-sm leading-relaxed">
            Official curse issuance portal. All curses are final.
            <br className="hidden sm:inline" />
            <span className="sm:hidden"> </span>
            We apologize for any convenience this may cause.
          </p>
        </div>

        {/* Input form */}
        <form onSubmit={handleSubmit} className="w-full max-w-sm mb-12">
          <label htmlFor="name-input" className="block text-[10px] sm:text-xs tracking-[0.2em] text-zinc-400 uppercase mb-2">
            Name of the cursed
          </label>
          <div className="flex gap-2">
            <input
              id="name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter a name..."
              autoComplete="off"
              className="flex-1 px-4 py-3 rounded-lg border border-zinc-200 bg-white text-zinc-900 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-shadow"
            />
            <button
              type="submit"
              disabled={!name.trim()}
              className="px-5 py-3 rounded-lg bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all shrink-0 cursor-pointer"
            >
              Curse
            </button>
          </div>
        </form>

        {/* Certificate */}
        {curse && showCertificate && (
          <div
            ref={certificateRef}
            className="certificate-enter w-full max-w-lg"
          >
            <div className="certificate-bg border-2 border-amber-900/20 rounded-sm p-6 sm:p-10 relative overflow-hidden shadow-lg">
              {/* Decorative corner borders */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-amber-900/30" />
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-amber-900/30" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-amber-900/30" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-amber-900/30" />

              {/* Header */}
              <div className="text-center mb-6">
                <p className="text-[9px] sm:text-[10px] tracking-[0.3em] text-amber-900/40 uppercase font-mono mb-1">
                  Ref: {refNumber}
                </p>
                <h2 className="font-serif text-base sm:text-xl font-bold text-amber-900 tracking-wide uppercase">
                  Official Notice of Inconvenience
                </h2>
                <div className="w-16 h-px bg-amber-900/30 mx-auto mt-3" />
              </div>

              {/* Body */}
              <div className="font-serif text-amber-900/80 text-sm sm:text-base leading-relaxed mb-6">
                <p className="mb-4">
                  The Department of Mild Inconveniences regrets to inform{" "}
                  <span className="font-bold text-amber-900 underline decoration-amber-900/30 underline-offset-2">
                    {cursedName}
                  </span>{" "}
                  that they have been selected for the following:
                </p>

                <blockquote className="border-l-2 border-amber-900/30 pl-4 py-2 my-4 text-amber-900 font-medium italic">
                  &ldquo;{curse.text}&rdquo;
                </blockquote>
              </div>

              {/* Details grid */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-[10px] sm:text-xs font-mono mb-6 border-t border-amber-900/10 pt-4">
                <div>
                  <span className="text-amber-900/40 uppercase tracking-wider">Severity</span>
                  <p className="text-amber-900/70 mt-0.5">{curse.severity}</p>
                </div>
                <div>
                  <span className="text-amber-900/40 uppercase tracking-wider">Duration</span>
                  <p className="text-amber-900/70 mt-0.5">{curse.duration}</p>
                </div>
                <div>
                  <span className="text-amber-900/40 uppercase tracking-wider">Issued by</span>
                  <p className="text-amber-900/70 mt-0.5">{curse.department}</p>
                </div>
                <div>
                  <span className="text-amber-900/40 uppercase tracking-wider">Date</span>
                  <p className="text-amber-900/70 mt-0.5">{today}</p>
                </div>
              </div>

              {/* Stamp */}
              <div
                className={`absolute -right-2 bottom-16 sm:bottom-12 ${
                  isStamping
                    ? "stamp-land"
                    : "opacity-0 scale-150 rotate-[-30deg]"
                }`}
              >
                <div className="w-[5.5rem] h-[5.5rem] sm:w-28 sm:h-28 rounded-full border-4 border-red-700/60 flex items-center justify-center rotate-[-5deg]">
                  <div className="text-center">
                    <p className="text-red-700/60 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider leading-tight">
                      Mildly
                      <br />
                      Cursed
                    </p>
                    <div className="w-8 h-px bg-red-700/40 mx-auto my-0.5" />
                    <p className="text-red-700/40 text-[7px] sm:text-[8px] uppercase tracking-wider">
                      Approved
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="text-center border-t border-amber-900/10 pt-4 mt-2">
                <p className="font-serif text-[10px] sm:text-xs text-amber-900/40 italic">
                  This curse is non-transferable, non-refundable, and almost certainly already in effect.
                </p>
              </div>
            </div>

            {/* Actions below certificate */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
              <button
                onClick={handleReset}
                className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors cursor-pointer"
              >
                &larr; Curse someone else
              </button>
              <span className="hidden sm:inline text-zinc-300">&middot;</span>
              <a
                href="https://shop.randomorium.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
              >
                Buy a protective hat &rarr;
              </a>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-100 px-6 py-6 text-[10px] sm:text-xs text-zinc-400 font-mono flex justify-between">
        <a href="https://randomorium.ai" className="hover:text-zinc-600 transition-colors">
          randomorium.ai
        </a>
        <span>dept. of mild inconveniences</span>
      </footer>
    </div>
  )
}
