export interface DebounceOptions {
  leading?: boolean
  trailing?: boolean
}

export interface ThrottleOptions {
  leading?: boolean
  trailing?: boolean
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  wait: number,
  options: DebounceOptions = {}
): (...args: Parameters<T>) => void {
  const { leading = false, trailing = true } = options
  let timeout: ReturnType<typeof setTimeout> | null = null
  let lastArgs: Parameters<T> | null = null

  return function (this: unknown, ...args: Parameters<T>) {
    lastArgs = args

    if (timeout === null && leading) {
      fn.apply(this, args)
    }

    if (timeout !== null) {
      clearTimeout(timeout)
    }

    timeout = setTimeout(() => {
      if (trailing && lastArgs) {
        fn.apply(this, lastArgs)
      }
      timeout = null
      lastArgs = null
    }, wait)
  }
}

export function throttle<T extends (...args: unknown[]) => unknown>(
  fn: T,
  wait: number,
  options: ThrottleOptions = {}
): (...args: Parameters<T>) => void {
  const { leading = true, trailing = true } = options
  let timeout: ReturnType<typeof setTimeout> | null = null
  let lastArgs: Parameters<T> | null = null
  let lastTime = 0

  return function (this: unknown, ...args: Parameters<T>) {
    const now = Date.now()

    if (!lastTime && !leading) {
      lastTime = now
    }

    const remaining = wait - (now - lastTime)

    if (remaining <= 0 || remaining > wait) {
      if (timeout) {
        clearTimeout(timeout)
        timeout = null
      }
      lastTime = now
      fn.apply(this, args)
    } else if (!timeout && trailing) {
      lastArgs = args
      timeout = setTimeout(() => {
        lastTime = leading ? Date.now() : 0
        timeout = null
        if (lastArgs) {
          fn.apply(this, lastArgs)
          lastArgs = null
        }
      }, remaining)
    }
  }
}
