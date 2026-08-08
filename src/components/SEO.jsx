import { useEffect } from 'react'
import { portfolioData } from '../data/portfolioData'

function setMeta(attr, key, value) {
  if (!value) return
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

export default function SEO() {
  useEffect(() => {
    const { seo, personal } = portfolioData
    document.title = seo.title || `${personal.name} | Portfolio`

    setMeta('name', 'description', seo.description)
    setMeta('name', 'author', personal.name)
    setMeta('name', 'keywords', seo.keywords)
    setMeta('property', 'og:title', seo.title)
    setMeta('property', 'og:description', seo.description)
    setMeta('property', 'og:image', seo.ogImage)
    setMeta('name', 'twitter:title', seo.title)
    setMeta('name', 'twitter:description', seo.description)
    setMeta('name', 'twitter:image', seo.ogImage)
  }, [])

  return null
}
