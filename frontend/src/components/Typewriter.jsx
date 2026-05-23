import { useState, useEffect } from 'react'

var ROLES = [
  'Python Developer',
  'Django Developer',
  'Python Trainer',
  'Data Analyst',
  'Web Scraping Expert',
]

function Typewriter() {
  var textState = useState('')
  var text = textState[0]
  var setText = textState[1]

  var roleIndexState = useState(0)
  var roleIndex = roleIndexState[0]
  var setRoleIndex = roleIndexState[1]

  var charIndexState = useState(0)
  var charIndex = charIndexState[0]
  var setCharIndex = charIndexState[1]

  var isDeletingState = useState(false)
  var isDeleting = isDeletingState[0]
  var setIsDeleting = isDeletingState[1]

  useEffect(function() {
    var current = ROLES[roleIndex]
    var speed = isDeleting ? 60 : 110

    if (!isDeleting && charIndex === current.length) {
      speed = 2000
    } else if (isDeleting && charIndex === 0) {
      speed = 400
    }

    var timer = setTimeout(function() {
      if (!isDeleting && charIndex < current.length) {
        setText(current.substring(0, charIndex + 1))
        setCharIndex(charIndex + 1)
      } else if (!isDeleting && charIndex === current.length) {
        setIsDeleting(true)
      } else if (isDeleting && charIndex > 0) {
        setText(current.substring(0, charIndex - 1))
        setCharIndex(charIndex - 1)
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false)
        setRoleIndex((roleIndex + 1) % ROLES.length)
      }
    }, speed)

    return function() {
      clearTimeout(timer)
    }
  }, [text, roleIndex, charIndex, isDeleting])

  return (
    <span className="text-white font-bold">
      {text}
      <span className="text-blue-400 animate-pulse">|</span>
    </span>
  )
}

export default Typewriter
