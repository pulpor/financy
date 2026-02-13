import { GraphQLScalarType, Kind } from 'graphql'

export const dateTimeScalar = new GraphQLScalarType({
  name: 'DateTime',
  description: 'Date custom scalar type',
  serialize(value: any) {
    if (value instanceof Date) {
      return value.toISOString()
    }
    if (typeof value === 'string') {
      return value
    }
    return new Date(value).toISOString()
  },
  parseValue(value: any) {
    const date = new Date(value)
    if (isNaN(date.getTime())) {
      throw new Error(`Invalid date: ${value}`)
    }
    return date
  },
  parseLiteral(ast: any) {
    if (ast.kind === Kind.STRING) {
      const date = new Date(ast.value as string)
      if (isNaN(date.getTime())) {
        throw new Error(`Invalid date: ${ast.value}`)
      }
      return date
    }
    if (ast.kind === Kind.INT) {
      return new Date(parseInt(ast.value as string, 10))
    }
    return null
  },
})
