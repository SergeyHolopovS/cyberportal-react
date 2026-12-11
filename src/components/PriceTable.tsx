import type { PricePlan } from '../data/pricing'

export function PriceTable({ plan }: { plan: PricePlan }) {
  const groups = [
    { title: 'Почасовая оплата', rows: plan.hourly },
    { title: 'Пакеты', rows: plan.packages },
  ]

  return (
    <article className="min-w-0 flex-1 rounded-[5px] border border-outline bg-panel [340px]:p-5.5 p-4 max-md:w-full">
      <div className="mb-4.25 flex flex-wrap items-center justify-between gap-x-3">
        <h3 className="font-display text-[34px] leading-10.5 font-bold">{plan.name}</h3>
        <p className="text-sm font-semibold tracking-[0.4px] text-accent">{plan.startingPrice}</p>
      </div>
      <table className="w-full table-fixed border-collapse text-left text-[13px] leading-4.5">
        <caption className="sr-only">Тарифы зала «{plan.name}»</caption>
        <colgroup>
          <col className="w-[38%]" />
          <col className="w-[31%]" />
          <col className="w-[31%]" />
        </colgroup>
        {groups.map(({ title, rows }) => (
          <tbody key={title}>
            <tr className="bg-[#1d2025] text-xs text-muted">
              <th scope="rowgroup" className="p-2.25 font-semibold">{title}</th>
              <th scope="col" className="p-2.25 font-semibold">Будни</th>
              <th scope="col" className="p-2.25 font-semibold">Выходные</th>
            </tr>
            {rows.map(([period, weekday, weekend]) => (
              <tr key={period} className="even:bg-panel odd:bg-[#191b20]">
                <th scope="row" className="px-2.25 py-1.75 font-normal">{period}</th>
                <td className="px-2.25 py-1.75">{weekday}</td>
                <td className="px-2.25 py-1.75">{weekend}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </article>
  )
}
