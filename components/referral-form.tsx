"use client"

import { useState, type FormEvent } from "react"
import { Loader2, Send } from "lucide-react"
import { SuccessScreen } from "./success-screen"

const GOOGLE_FORM_ACTION = "https://docs.google.com/forms/d/e/1FAIpQLSdkbeck39AfSjaOIZDLAdPmDvoMtraOvzF7IE5prArl_Eu1BA/formResponse"

const ENTRY_IDS = {
  email: "entry.1894998998",
  referrerName: "entry.280753180",
  referrerNameKana: "entry.1361367413",
  referrerPhone: "entry.2060548534",
  friendName: "entry.771757534",
  friendNameKana: "entry.1736570544",
  relationship: "entry.901122763",
  referralReason: "entry.847009890",
} as const

const REFERRAL_REASONS = [
  "ライファーのサービスに満足したから",
  "プレゼントが魅力的だったから",
  "周りにお悩みの方がいたから",
  "担当FPの対応に満足したから",
] as const

export function ReferralForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [referralCode, setReferralCode] = useState("")

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formElement = e.currentTarget
    const formData = new FormData(formElement)

    const phoneInput = formElement.querySelector(
      `input[name="${ENTRY_IDS.referrerPhone}"]`
    ) as HTMLInputElement
    const phoneValue = phoneInput ? phoneInput.value : ""
    setReferralCode(phoneValue.replace(/\D/g, ""))

    const params = new URLSearchParams()
    formData.forEach((value, key) => {
      params.append(key, String(value))
    })

    const iframe = document.createElement("iframe")
    iframe.style.display = "none"
    iframe.src = GOOGLE_FORM_ACTION + "?" + params.toString()
    document.body.appendChild(iframe)

    setTimeout(() => {
      try { document.body.removeChild(iframe) } catch (_e) { /* cleanup */ }
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 3000)
  }

  if (isSubmitted) return <SuccessScreen referralCode={referralCode} />

  return (
    <section className="mx-auto max-w-2xl px-5 pb-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* メールアドレス */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <label className="mb-1 block text-sm font-medium">
            メールアドレス <span className="text-destructive">*</span>
          </label>
          <input
            name={ENTRY_IDS.email}
            type="email"
            required
            className="w-full border-b border-input bg-transparent py-2 text-sm focus:border-primary focus:outline-none"
          />
        </div>

        {/* 紹介者名 */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <label className="mb-1 block text-sm font-medium">
            ご紹介者様ご本人のお名前（フルネーム） <span className="text-destructive">*</span>
          </label>
          <input
            name={ENTRY_IDS.referrerName}
            type="text"
            required
            className="w-full border-b border-input bg-transparent py-2 text-sm focus:border-primary focus:outline-none"
          />
        </div>

        {/* 紹介者名カナ */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <label className="mb-1 block text-sm font-medium">
            ご紹介者様ご本人のお名前（カタカナ） <span className="text-destructive">*</span>
          </label>
          <input
            name={ENTRY_IDS.referrerNameKana}
            type="text"
            required
            className="w-full border-b border-input bg-transparent py-2 text-sm focus:border-primary focus:outline-none"
          />
        </div>

        {/* 紹介者電話番号 */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <label className="mb-1 block text-sm font-medium">
            ご紹介者様のお電話番号 <span className="text-destructive">*</span>
          </label>
          <p className="mb-2 text-xs text-muted-foreground">
            ※ハイフンなし。これが紹介コードになります。
          </p>
          <input
            name={ENTRY_IDS.referrerPhone}
            type="tel"
            required
            placeholder="09012345678"
            className="w-full border-b border-input bg-transparent py-2 text-sm focus:border-primary focus:outline-none"
          />
        </div>

        {/* お友達名 */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <label className="mb-1 block text-sm font-medium">
            お友達・ご家族のお名前 <span className="text-destructive">*</span>
          </label>
          <input
            name={ENTRY_IDS.friendName}
            type="text"
            required
            className="w-full border-b border-input bg-transparent py-2 text-sm focus:border-primary focus:outline-none"
          />
        </div>

        {/* お友達名カナ */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <label className="mb-1 block text-sm font-medium">
            お友達・ご家族のお名前（カタカナ） <span className="text-destructive">*</span>
          </label>
          <input
            name={ENTRY_IDS.friendNameKana}
            type="text"
            required
            className="w-full border-b border-input bg-transparent py-2 text-sm focus:border-primary focus:outline-none"
          />
        </div>

        {/* ご関係 */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <label className="mb-1 block text-sm font-medium">
            ご紹介者様とのご関係 <span className="text-destructive">*</span>
          </label>
          <input
            name={ENTRY_IDS.relationship}
            type="text"
            required
            className="w-full border-b border-input bg-transparent py-2 text-sm focus:border-primary focus:outline-none"
          />
        </div>

        {/* きっかけ */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <p className="mb-3 text-sm font-medium">
            ご紹介のきっかけ（複数選択可） <span className="text-destructive">*</span>
          </p>
          <div className="flex flex-col gap-3">
            {REFERRAL_REASONS.map((reason) => (
              <label
                key={reason}
                className="flex items-center gap-3 text-sm cursor-pointer hover:opacity-80"
              >
                <input
                  type="checkbox"
                  name={ENTRY_IDS.referralReason}
                  value={reason}
                  className="h-4 w-4 rounded accent-primary border-input"
                />
                {reason}
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-bold text-primary-foreground shadow-md transition-all hover:opacity-90"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              送信中...
            </>
          ) : (
            <>
              <Send className="h-5 w-5" />
              送信
            </>
          )}
        </button>
      </form>
    </section>
  )
}
