export function HeroSection() {
  return (
    <section className={'mx-auto max-w-7xl px-[32px] relative flex items-center justify-between mt-16 mb-12'}>
      <div className={'text-center w-full '}>
        <div
          className={
            'mx-auto mb-5 inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-muted-foreground shadow-[0_0_40px_rgba(117,173,255,0.08)] backdrop-blur'
          }
        >
          Private liquidity • Secure settlement • 65+ countries
        </div>
        <h1 className={'text-[48px] leading-[48px] md:text-[80px] md:leading-[80px] tracking-[-1.6px] font-medium'}>
          Paynis - Secure Private Exchange Platform.
          <br />
          Convert crypto and FIAT with confidence.
        </h1>
        <p
          className={
            'mx-auto mt-6 max-w-3xl text-[18px] leading-[27px] md:text-[20px] md:leading-[30px] text-muted-foreground'
          }
        >
          Purpose-built for private crypto-to-FIAT, FIAT-to-crypto, and crypto-to-crypto exchanges with clear tracking,
          trusted wallet partners, and a settlement experience designed around discretion, speed, and security.
        </p>
      </div>
    </section>
  );
}
