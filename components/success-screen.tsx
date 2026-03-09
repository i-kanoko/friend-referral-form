"use client"

import { useState } from "react"
import { CheckCircle2, Copy, MessageCircle } from "lucide-react"

interface SuccessScreenProps {
  referralCode: string
}

function buildMessageText(code: string): string {
  return `この度は【ライファーの無料FP相談 お友達紹介キャンペーン】にご興味をお持ちいただきありがとうございます。
当社で初めてご面談を実施された方に選べるギフトチケット1500円等をプレゼントしております。
もしよろしければ、ぜひこの機会にお申込みください。

申込用サイト：
https://www.lif-er.com/form/contact?utm_source=lifer&utm_medium=mail&utm_campaign=Jlts100Schs785&code=Jlts100Schs785
紹介コードは【${code}】です！

※ご不明の際はこちらにご連絡ください。
お問い合わせ先：contact@lif-er.com`
}

export function SuccessScreen({ referralCode }: SuccessScreenProps) {
  const [copied, setCopied] = useState(false)
  const message = buildMessageText(referralCode)

  const handleLineShare = async () => {
    // 1. Copy to clipboard
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea")
      textarea.value = message
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
      setCopied(true)
    }

    // 2. Open LINE with the message
    const lineUrl = `https://line.me/R/msg/text/${encodeURIComponent(message)}`
    window.open(lineUrl, "_blank")
  }

  return (
    <section className="mx-auto max-w-lg px-5 py-10">
      <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        {/* Success icon */}
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 className="h-10 w-10 text-primary" />
        </div>

        <h2 className="mb-2 text-xl font-bold text-card-foreground">
          {"お申込みありがとうございます！"}
        </h2>
        <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
          {"お申込みを受け付けました。"}
          <br />
          {"担当者よりご連絡差し上げますので、しばらくお待ちください。"}
        </p>

        {/* Referral code */}
        <div className="mb-8 rounded-xl bg-secondary p-5">
          <p className="mb-1 text-xs font-medium text-muted-foreground">
            {"あなたの紹介コード"}
          </p>
          <div className="flex items-center justify-center gap-2">
            <span className="font-mono text-2xl font-bold tracking-widest text-card-foreground">
              {referralCode}
            </span>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(referralCode)
                setCopied(true)
                setTimeout(() => setCopied(false), 2000)
              }}
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-card-foreground"
              aria-label="紹介コードをコピー"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>
          {copied && (
            <p className="mt-2 text-xs font-medium text-primary">
              {"コピーしました！"}
            </p>
          )}
        </div>

        {/* LINE share button */}
        <button
          type="button"
          onClick={handleLineShare}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-line-green px-8 py-5 text-lg font-bold text-white shadow-lg transition-all hover:opacity-90 active:scale-[0.98]"
        >
          <MessageCircle className="h-7 w-7" />
          {"LINEで友達に送る"}
        </button>

        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          {"ボタンをタップするとメッセージがコピーされ、"}
          <br />
          {"LINEアプリが起動します。"}
        </p>
      </div>
    </section>
  )
}
