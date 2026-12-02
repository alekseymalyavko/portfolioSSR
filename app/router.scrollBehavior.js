const HEADER_HEIGHT = 56

// The target section may not be rendered yet right after navigation,
// so poll for it (up to ~5s) before scrolling.
const findEl = (hash, attempt = 0) => {
  const el = document.querySelector(hash)
  if (el || attempt > 50) {
    return Promise.resolve(el)
  }
  return new Promise(resolve => {
    setTimeout(() => resolve(findEl(hash, attempt + 1)), 100)
  })
}

export default async function (to, from, savedPosition) {
  if (savedPosition) {
    return savedPosition
  }
  if (to.hash) {
    const el = await findEl(to.hash)
    if (el) {
      window.scrollTo({ top: el.offsetTop - HEADER_HEIGHT, behavior: 'smooth' })
    }
    return
  }
  return { x: 0, y: 0 }
}
