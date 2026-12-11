import { PriceTable } from '../components/PriceTable'
import { pricePlans } from '../data/pricing'
import { phoneHref, phoneNumber } from '../data/clubContacts'

export function Pricing() {
  return (
    <section className="flex flex-col gap-7.25 items-start overflow-clip [340px]:pb-20 [340px]:pt-21.25 [340px]:px-16 px-10 py-16 relative shrink-0 w-full page-section" id="pricing">
      <div className="[word-break:break-word] flex flex-col gap-3.25 items-start overflow-clip relative shrink-0 w-full">
        <p className="font-sans font-semibold leading-4.25 relative shrink-0 text-accent text-[13px] tracking-[1.5px] whitespace-nowrap">
          03 / СТОИМОСТЬ ИГРЫ
        </p>
        <div className="flex gap-7.5 items-center overflow-clip relative shrink-0 w-full section-heading">
          <h2 className="flex-[1_0_0] font-display font-bold leading-16.25 min-w-px relative text-ink text-[56px] tracking-[-0.7px]">
            ТАРИФЫ
          </h2>
          <p className="font-sans font-normal leading-6 relative shrink-0 text-muted w-102">
            В таблицах первая цена — при онлайн-бронировании, вторая — при оплате в клубе.
          </p>
        </div>
      </div>
      <div className="[word-break:break-word] flex gap-5 items-start overflow-clip relative shrink-0 w-full two-column">
        {pricePlans.map((plan) => <PriceTable key={plan.name} plan={plan} />)}
      </div>
      <div className="flex items-center justify-between overflow-clip relative shrink-0 w-full pricing-actions">
        <p className="[word-break:break-word] font-sans font-normal leading-4.75 relative shrink-0 text-muted text-[15px] whitespace-nowrap wrap-copy">
          Уточнить тариф и выбрать место: {phoneNumber}
        </p>
        <a className="bg-accent flex flex-col items-start overflow-clip px-4.5 py-3.5 relative rounded-sm shrink-0 primary-action" href={phoneHref}>
          <p className="[word-break:break-word] font-sans font-semibold leading-4.5 relative shrink-0 text-[#101209] text-sm whitespace-pre">{`Забронировать ПК  ↗`}</p>
        </a>
      </div>
    </section>
  )
}
