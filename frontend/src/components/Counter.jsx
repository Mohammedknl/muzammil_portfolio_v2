import { useState, useEffect, useRef } from 'react'

function Counter({ target, suffix, duration }) {
  var actualDuration = duration || 2000
  var actualSuffix = suffix || ''

  var ref = useRef(null)
  var countState = useState(0)
  var count = countState[0]
  var setCount = countState[1]
  var startedState = useState(false)
  var started = startedState[0]
  var setStarted = startedState[1]

  useEffect(function() {
    var observer = new IntersectionObserver(
      function(entries) {
        if (entries[0].isIntersecting && !started) {
          setStarted(true)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) {
      observer.observe(ref.current)
    }
    return function() {
      observer.disconnect()
    }
  }, [started])

  useEffect(function() {
    if (!started) return
    var startTime = null
    function animate(timestamp) {
      if (!startTime) startTime = timestamp
      var progress = timestamp - startTime
      var percentage = Math.min(progress / actualDuration, 1)
      setCount(Math.floor(percentage * target))
      if (percentage < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }
    requestAnimationFrame(animate)
  }, [started, target, actualDuration])

  return (
    <span ref={ref}>
      {count}{actualSuffix}
    </span>
  )
}

export default Counter
