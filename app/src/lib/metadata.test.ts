import { merge } from "./metadata"


test('merge', () => {
  const a = [
    {
      key: 'a',
      value: 'a value'
    },
    {
      key: 'b',
      value: 'WRONG'
    },
    {
      key: 'a.b',
      value: 'WRONG'
    }
  ]

  const b = [
    {
      key: 'b',
      value: 'b value'
    }
  ]

  const result = merge(a, b, true)

  expect(result.length).toBe(2)
  expect(result[0].key).toBe('a')
  expect(result[0].value).toBe('a value')
  expect(result[1].key).toBe('b')
  expect(result[1].value).toBe('b value')

  expect(merge(a,b).length).toBe(3)

})