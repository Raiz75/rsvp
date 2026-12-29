import {
  Dancing_Script,
  Geist_Mono,
  Inter,
  Meie_Script,
  MonteCarlo,
  Overlock_SC,
  PT_Serif_Caption,
  Tangerine,
} from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
})

const monteCarlo = MonteCarlo({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-montecarlo",
})

const overlockSC = Overlock_SC({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-overlock-sc",
})

const meieScript = Meie_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-meie-script",
})

const ptSerifCaption = PT_Serif_Caption({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-pt-serif-caption",
})

const tangerine = Tangerine({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-tangerine",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
        dancingScript.variable,
        monteCarlo.variable,
        overlockSC.variable,
        meieScript.variable,
        ptSerifCaption.variable,
        tangerine.variable,
        "scroll-smooth motion-reduce:scroll-auto"
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
