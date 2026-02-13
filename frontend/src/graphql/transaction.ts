import { gql } from '@apollo/client'

export const GET_TRANSACTIONS_QUERY = gql`
  query GetTransactions {
    transactions {
      id
      description
      value
      type
      date
      createdAt
      updatedAt
      category {
        id
        title
        icon
        color
      }
    }
  }
`

export const CREATE_TRANSACTION_MUTATION = gql`
  mutation CreateTransaction($description: String!, $value: Float!, $type: String!, $categoryId: ID!, $date: String) {
    createTransaction(description: $description, value: $value, type: $type, categoryId: $categoryId, date: $date) {
      id
      description
      value
      type
      date
      createdAt
      updatedAt
      category {
        id
        title
        icon
        color
      }
    }
  }
`

export const UPDATE_TRANSACTION_MUTATION = gql`
  mutation UpdateTransaction($id: ID!, $description: String, $value: Float, $type: String, $categoryId: ID, $date: String) {
    updateTransaction(id: $id, description: $description, value: $value, type: $type, categoryId: $categoryId, date: $date) {
      id
      description
      value
      type
      date
      updatedAt
      category {
        id
        title
        icon
        color
      }
    }
  }
`

export const DELETE_TRANSACTION_MUTATION = gql`
  mutation DeleteTransaction($id: ID!) {
    deleteTransaction(id: $id)
  }
`
