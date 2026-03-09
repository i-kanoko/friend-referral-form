export function HeroSection() {
  return (
    <section>
      <div className="bg-[#f4845f] py-5">
        <div className="mx-auto flex max-w-2xl items-center justify-center gap-3 px-5">
          <div className="flex items-baseline gap-0.5">
            <span className="text-2xl font-bold text-card-foreground">
              {"Life"}
            </span>
            <span className="text-2xl font-bold text-primary">{"R"}</span>
          </div>
          <span className="text-sm font-medium text-card-foreground/80 md:text-base">
            {"ライファー ー よりよい人生を ー"}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-5 pt-8 pb-4">
        <h1 className="text-balance text-xl font-bold text-foreground md:text-2xl">
          {"お友達紹介限定_面談申込フォーム（ご紹介者様）"}
        </h1>
      </div>
    </section>
  )
}
