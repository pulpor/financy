import { gql } from '@apollo/client'

export const GET_CATEGORIES_QUERY = gql`
  query GetCategories {
    categories {
      id
      title
      description
      icon
      color
      createdAt
      updatedAt
    }
  }
`

export const CREATE_CATEGORY_MUTATION = gql`
  mutation CreateCategory($title: String!, $icon: String, $color: String, $description: String) {
    createCategory(title: $title, icon: $icon, color: $color, description: $description) {
      id
      title
      description
      icon
      color
      createdAt
      updatedAt
    }
  }
`

export const UPDATE_CATEGORY_MUTATION = gql`
  mutation UpdateCategory($id: ID!, $title: String, $icon: String, $color: String, $description: String) {
    updateCategory(id: $id, title: $title, icon: $icon, color: $color, description: $description) {
      id
      title
      description
      icon
      color
      updatedAt
    }
  }
`

export const DELETE_CATEGORY_MUTATION = gql`
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id)
  }
`
