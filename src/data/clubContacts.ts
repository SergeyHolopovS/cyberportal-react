export const phoneNumber = '+7 (995) 236-21-63'
const phoneDigits = phoneNumber.replace(/\D/g, '')

export const phoneHref = `tel:+${phoneDigits}`
export const whatsappUrl = `https://wa.me/${phoneDigits}`

const address = 'Санкт-Петербург, проспект Ветеранов, 147В'
const maps = 'https://yandex.ru/maps/'
export const reviewsUrl = `${maps}?text=${encodeURIComponent('CyberPortal, ' + address)}`
export const directionsUrl = `${maps}?mode=routes&rtext=~${encodeURIComponent(address)}&rtt=auto`
