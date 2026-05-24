import { describe, it, expect } from 'vitest'
import { Hello, HelloResponse } from '@/lib/dtos'

describe('DTOs imports', () => {
  it('Hello class can be instantiated', () => {
    const hello = new Hello()
    expect(hello).toBeInstanceOf(Hello)
  })

  it('Hello has default name property', () => {
    const hello = new Hello()
    expect(hello.name).toBeUndefined()
  })

  it('Hello accepts name via constructor', () => {
    const hello = new Hello({ name: 'World' })
    expect(hello.name).toBe('World')
  })

  it('Hello returns correct type name', () => {
    const hello = new Hello()
    expect(hello.getTypeName()).toBe('Hello')
  })

  it('Hello returns correct HTTP method', () => {
    const hello = new Hello()
    expect(hello.getMethod()).toBe('GET')
  })

  it('Hello creates HelloResponse instance', () => {
    const hello = new Hello()
    const response = hello.createResponse()
    expect(response).toBeInstanceOf(HelloResponse)
  })

  it('HelloResponse can be instantiated', () => {
    const response = new HelloResponse()
    expect(response).toBeInstanceOf(HelloResponse)
  })

  it('HelloResponse has result property', () => {
    const response = new HelloResponse()
    expect(response.result).toBeUndefined()
  })

  it('HelloResponse accepts result via constructor', () => {
    const response = new HelloResponse({ result: 'Hello, World!' })
    expect(response.result).toBe('Hello, World!')
  })
})
