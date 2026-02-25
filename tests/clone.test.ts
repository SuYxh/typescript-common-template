import { describe, it, expect } from 'vitest'
import { deepClone } from '../src'

describe('deepClone', () => {
  it('should clone primitive values', () => {
    expect(deepClone(123)).toBe(123)
    expect(deepClone('hello')).toBe('hello')
    expect(deepClone(true)).toBe(true)
    expect(deepClone(null)).toBe(null)
    expect(deepClone(undefined)).toBe(undefined)
  })

  it('should clone arrays', () => {
    const arr = [1, 2, 3]
    const cloned = deepClone(arr)
    expect(cloned).toEqual(arr)
    expect(cloned).not.toBe(arr)
  })

  it('should clone nested arrays', () => {
    const arr = [[1, 2], [3, 4]]
    const cloned = deepClone(arr)
    expect(cloned).toEqual(arr)
    expect(cloned[0]).not.toBe(arr[0])
  })

  it('should clone objects', () => {
    const obj = { a: 1, b: 2 }
    const cloned = deepClone(obj)
    expect(cloned).toEqual(obj)
    expect(cloned).not.toBe(obj)
  })

  it('should clone nested objects', () => {
    const obj = { a: { b: { c: 1 } } }
    const cloned = deepClone(obj)
    expect(cloned).toEqual(obj)
    expect(cloned.a).not.toBe(obj.a)
    expect(cloned.a.b).not.toBe(obj.a.b)
  })

  it('should clone mixed structures', () => {
    const obj = {
      arr: [1, 2, { nested: true }],
      obj: { arr: [3, 4] }
    }
    const cloned = deepClone(obj)
    expect(cloned).toEqual(obj)
    expect(cloned.arr).not.toBe(obj.arr)
    expect(cloned.obj).not.toBe(obj.obj)
  })
})
