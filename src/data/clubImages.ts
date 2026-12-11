// Пути относятся к public/cyberportal и учитывают размещение сайта в подкаталоге.
const base = `${import.meta.env.BASE_URL}cyberportal/`

export const clubImages = {
  heroPhoto: base + 'hero.png',
  comfortPhoto: base + 'room-comfort.png',
  vipPhoto: base + 'room-vip.png',
  counterStrikeCover: base + 'counter-strike-2.png',
  dotaCover: base + 'dota-2.png',
  pubgCover: base + 'pubg.png',
  fortniteCover: base + 'fortnite.png',
  valorantCover: base + 'valorant.png',
  gtaCover: base + 'gta-v.png',
  contactPhoto: base + 'interior.png',
}
