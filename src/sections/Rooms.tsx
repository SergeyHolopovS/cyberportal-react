import { ClubFloorPlan } from '../components/ClubFloorPlan'
import { clubImages } from '../data/clubImages'
import { ClubImage } from '../components/ClubImage'

export function Rooms() {
  return (
    <section className="flex flex-col gap-7.5 items-start overflow-clip pb-23.25 pt-24.25 px-16 relative shrink-0 w-full page-section" id="rooms">
      <div className="flex flex-col gap-3.25 items-start overflow-clip relative shrink-0 w-full">
        <p className="[word-break:break-word] font-sans font-semibold leading-4.25 relative shrink-0 text-accent text-[13px] tracking-[1.5px] whitespace-nowrap">
          01 / ИГРОВЫЕ ЗОНЫ
        </p>
        <div className="flex gap-7.5 items-center overflow-clip relative shrink-0 w-full section-heading">
          <h2 className="[word-break:break-word] flex-[1_0_0] font-display font-bold leading-16.25 min-w-px relative text-ink text-[56px] tracking-[-0.7px]">
            ВЫБЕРИ СВОЙ ЗАЛ
          </h2>
          <div className="flex flex-col items-start overflow-clip relative shrink-0 w-102">
            <p className="[word-break:break-word] font-sans font-normal leading-6 relative shrink-0 text-muted text-base w-full">
              Два зала по 10 ПК. Можно прийти одному, а можно занять ряд для всей команды.
            </p>
          </div>
        </div>
      </div>
      <div className="flex gap-5 items-start overflow-clip relative shrink-0 w-full two-column">
        <div className="bg-panel border border-outline border-solid flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative rounded-[5px]">
          <div className="h-57.5 room-photo relative shrink-0 w-full">
            <ClubImage alt="Игровой ряд зала Комфорт" loading="lazy" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={clubImages.comfortPhoto} />
          </div>
          <div className="flex flex-col gap-4.5 items-start overflow-clip pb-6.25 pt-6 px-6.5 relative shrink-0 w-full">
            <div className="flex items-center justify-between overflow-clip relative shrink-0 w-full">
              <div className="[word-break:break-word] flex flex-col gap-0.75 items-start overflow-clip relative shrink-0 whitespace-nowrap">
                <p className="font-sans font-semibold leading-3.5 relative shrink-0 text-accent text-[11px] tracking-[1.4px]">
                  ЗАЛ 01
                </p>
                <p className="font-display font-bold leading-10.5 relative shrink-0 text-ink text-[34px]">
                  Комфорт
                </p>
              </div>
              <div className="border border-outline border-solid flex flex-col items-start overflow-clip px-3 py-2 relative rounded-[5px] shrink-0">
                <p className="[word-break:break-word] font-sans font-semibold leading-4.25 relative shrink-0 text-ink text-[13px] whitespace-nowrap">
                  10 ПК
                </p>
              </div>
            </div>
            <div className="bg-outline h-px relative shrink-0 w-full" />
            <div className="[word-break:break-word] flex font-sans font-semibold gap-3 items-start overflow-clip relative shrink-0 w-full">
              <div className="flex flex-[1_0_0] flex-col gap-4 items-start min-w-px overflow-clip relative">
                <div className="flex flex-col gap-1 items-start overflow-clip relative shrink-0 w-full">
                  <p className="leading-3.5 relative shrink-0 text-muted text-[10px] tracking-[1.1px] w-full">
                    ВИДЕОКАРТА
                  </p>
                  <p className="leading-5.25 relative shrink-0 text-ink text-[15px] w-full">
                    NVIDIA GeForce RTX 2060
                  </p>
                </div>
                <div className="flex flex-col gap-1 items-start overflow-clip relative shrink-0 w-full">
                  <p className="leading-3.5 relative shrink-0 text-muted text-[10px] tracking-[1.1px] w-full">
                    ПРОЦЕССОР
                  </p>
                  <p className="leading-5.25 relative shrink-0 text-ink text-[15px] w-full">
                    Intel Core i5-12400F
                  </p>
                </div>
              </div>
              <div className="flex flex-[1_0_0] flex-col gap-4 items-start min-w-px overflow-clip relative">
                <div className="flex flex-col gap-1 items-start overflow-clip relative shrink-0 w-full">
                  <p className="leading-3.5 relative shrink-0 text-muted text-[10px] tracking-[1.1px] w-full">
                    МОНИТОР
                  </p>
                  <p className="leading-5.25 relative shrink-0 text-ink text-[15px] w-full">
                    ASUS TUF 24,5″ · 180 Гц
                  </p>
                </div>
                <div className="flex flex-col gap-1 items-start overflow-clip relative shrink-0 w-full">
                  <p className="leading-3.5 relative shrink-0 text-muted text-[10px] tracking-[1.1px] w-full">
                    ПАМЯТЬ
                  </p>
                  <p className="leading-5.25 relative shrink-0 text-ink text-[15px] w-full">
                    16 ГБ DDR4
                  </p>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-sans font-normal leading-4.75 relative shrink-0 text-muted text-[13px] w-full">
              Logitech G403 Hero · клавиатура Red Square · наушники Bloody
            </p>
          </div>
        </div>
        <div className="bg-panel border border-outline border-solid flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative rounded-[5px]">
          <div className="h-57.5 room-photo relative shrink-0 w-full">
            <ClubImage alt="Игровой ряд зала VIP" loading="lazy" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={clubImages.vipPhoto} />
          </div>
          <div className="flex flex-col gap-4.5 items-start overflow-clip pb-6.25 pt-6 px-6.5 relative shrink-0 w-full">
            <div className="flex items-center justify-between overflow-clip relative shrink-0 w-full">
              <div className="[word-break:break-word] flex flex-col gap-0.75 items-start overflow-clip relative shrink-0 whitespace-nowrap">
                <p className="font-sans font-semibold leading-3.5 relative shrink-0 text-accent text-[11px] tracking-[1.4px]">
                  ЗАЛ 02
                </p>
                <p className="font-display font-bold leading-10.5 relative shrink-0 text-ink text-[34px]">
                  VIP
                </p>
              </div>
              <div className="border border-outline border-solid flex flex-col items-start overflow-clip px-3 py-2 relative rounded-[5px] shrink-0">
                <p className="[word-break:break-word] font-sans font-semibold leading-4.25 relative shrink-0 text-ink text-[13px] whitespace-nowrap">
                  10 ПК
                </p>
              </div>
            </div>
            <div className="bg-outline h-px relative shrink-0 w-full" />
            <div className="[word-break:break-word] flex font-sans font-semibold gap-3 items-start overflow-clip relative shrink-0 w-full">
              <div className="flex flex-[1_0_0] flex-col gap-4 items-start min-w-px overflow-clip relative">
                <div className="flex flex-col gap-1 items-start overflow-clip relative shrink-0 w-full">
                  <p className="leading-3.5 relative shrink-0 text-muted text-[10px] tracking-[1.1px] w-full">
                    ВИДЕОКАРТА
                  </p>
                  <p className="leading-5.25 relative shrink-0 text-ink text-[15px] w-full">
                    NVIDIA GeForce RTX 3060 Ti
                  </p>
                </div>
                <div className="flex flex-col gap-1 items-start overflow-clip relative shrink-0 w-full">
                  <p className="leading-3.5 relative shrink-0 text-muted text-[10px] tracking-[1.1px] w-full">
                    ПРОЦЕССОР
                  </p>
                  <p className="leading-5.25 relative shrink-0 text-ink text-[15px] w-full">
                    Intel Core i5-13400F
                  </p>
                </div>
              </div>
              <div className="flex flex-[1_0_0] flex-col gap-4 items-start min-w-px overflow-clip relative">
                <div className="flex flex-col gap-1 items-start overflow-clip relative shrink-0 w-full">
                  <p className="leading-3.5 relative shrink-0 text-muted text-[10px] tracking-[1.1px] w-full">
                    МОНИТОР
                  </p>
                  <p className="leading-5.25 relative shrink-0 text-ink text-[15px] w-full">
                    ASRock 27″ · 280 Гц
                  </p>
                </div>
                <div className="flex flex-col gap-1 items-start overflow-clip relative shrink-0 w-full">
                  <p className="leading-3.5 relative shrink-0 text-muted text-[10px] tracking-[1.1px] w-full">
                    ПАМЯТЬ
                  </p>
                  <p className="leading-5.25 relative shrink-0 text-ink text-[15px] w-full">
                    32 ГБ DDR4
                  </p>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-sans font-normal leading-4.75 relative shrink-0 text-muted text-[13px] w-full">
              Logitech G403 Hero · клавиатура Red Square · HyperX Cloud 3
            </p>
          </div>
        </div>
      </div>
      <ClubFloorPlan />
      <div className="[word-break:break-word] flex gap-5 items-start overflow-clip relative shrink-0 w-full three-column">
        <div className="border border-outline border-solid flex flex-[1_0_0] flex-col gap-1.75 items-start min-w-px overflow-clip p-4.25 relative rounded-[5px]">
          <p className="font-sans font-semibold leading-3.75 relative shrink-0 text-accent text-xs whitespace-nowrap">
            01
          </p>
          <p className="font-sans font-semibold leading-5 relative shrink-0 text-ink text-base whitespace-nowrap">
            Оптоволоконный интернет
          </p>
          <p className="font-sans font-normal leading-5 min-w-full relative shrink-0 text-muted text-[13px] w-min">
            Выделенный канал для стабильного соединения.
          </p>
        </div>
        <div className="border border-outline border-solid flex flex-[1_0_0] flex-col gap-1.75 items-start min-w-px overflow-clip p-4.25 relative rounded-[5px]">
          <p className="font-sans font-semibold leading-3.75 relative shrink-0 text-accent text-xs whitespace-nowrap">
            02
          </p>
          <p className="font-sans font-semibold leading-5 relative shrink-0 text-ink text-base whitespace-nowrap">
            Удобные игровые кресла
          </p>
          <p className="font-sans font-normal leading-5 min-w-full relative shrink-0 text-muted text-[13px] w-min">
            Поддержка спины и шеи на длинных сессиях.
          </p>
        </div>
        <div className="border border-outline border-solid flex flex-[1_0_0] flex-col gap-1.75 items-start min-w-px overflow-clip p-4.25 relative rounded-[5px]">
          <p className="font-sans font-semibold leading-3.75 relative shrink-0 text-accent text-xs whitespace-nowrap">
            03
          </p>
          <p className="font-sans font-semibold leading-5 relative shrink-0 text-ink text-base whitespace-nowrap">
            Бар и перекусы
          </p>
          <p className="font-sans font-normal leading-5 min-w-full relative shrink-0 text-muted text-[13px] w-min">
            Энергетики, прохладительные напитки и горячие закуски.
          </p>
        </div>
      </div>
    </section>
  )
}
