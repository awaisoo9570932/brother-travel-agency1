import { useEffect, useRef } from 'react'
import { createApp, h, reactive } from 'vue'

/**
 * Mounts a Vue 3 Single File Component inside React with reactive props
 * and forwards emitted Vue events cleanly to React callbacks.
 */
export default function VueBridge({ component, props = {}, listeners = {}, className = '' }) {
  const containerRef = useRef(null)
  const reactivePropsRef = useRef(null)
  const listenersRef = useRef(listeners)
  listenersRef.current = listeners

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const reactiveProps = reactive({ ...props })
    reactivePropsRef.current = reactiveProps

    const app = createApp({
      render() {
        const eventBindings = {}
        Object.keys(listenersRef.current || {}).forEach((eventName) => {
          const camel = eventName.replace(/-([a-z])/g, (_, c) => c.toUpperCase())
          const handlerName = 'on' + camel.charAt(0).toUpperCase() + camel.slice(1)
          eventBindings[handlerName] = (...args) => {
            listenersRef.current[eventName]?.(...args)
          }
        })
        return h(component, { ...reactiveProps, ...eventBindings })
      }
    })

    app.mount(el)

    return () => {
      app.unmount()
      reactivePropsRef.current = null
    }
  }, [component])

  useEffect(() => {
    if (!reactivePropsRef.current) return
    Object.keys(props).forEach((key) => {
      reactivePropsRef.current[key] = props[key]
    })
  }, [props])

  return <div ref={containerRef} className={className} />
}
