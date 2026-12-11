import { useEffect } from 'react'
import { useReducedMotion } from 'motion/react'

export default function useScrollReveals() {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (reducedMotion || !('IntersectionObserver' in window)) {
      document.documentElement.classList.remove('motion-enabled')
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px 10% 0px' })

    const observeReveal = (element: HTMLElement) => {
      if (element.dataset.revealObserved) return
      element.dataset.revealObserved = 'true'
      observer.observe(element)
    }

    elements.forEach(observeReveal)
    document.documentElement.classList.add('motion-enabled')

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return
          if (node.matches('[data-reveal]')) observeReveal(node)
          node.querySelectorAll<HTMLElement>('[data-reveal]').forEach(observeReveal)
        })
        record.removedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return
          if (node.matches('[data-reveal]')) observer.unobserve(node)
          node.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => observer.unobserve(element))
        })
      })
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [reducedMotion])
}
