import { useEffect, useState } from 'react'

const SECTION_IDS = [
  'about',
  'skills',
  'projects',
  'more-projects',
  'education',
  'certifications',
  'volunteering',
  'contact',
]

export function useActiveSection() {
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  return active
}