import { isArray, isObject } from './is'

export function deepClone<T>(source: T): T {
  if (source === null || typeof source !== 'object') {
    return source
  }

  if (isArray(source)) {
    return source.map(item => deepClone(item)) as T
  }

  if (isObject(source)) {
    const result: Record<string, unknown> = {}
    for (const key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        result[key] = deepClone((source as Record<string, unknown>)[key])
      }
    }
    return result as T
  }

  return source
}
