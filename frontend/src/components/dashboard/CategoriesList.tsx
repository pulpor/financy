import { useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { DELETE_CATEGORY_MUTATION, GET_CATEGORIES_QUERY } from '@/graphql/category'
import { GET_TRANSACTIONS_QUERY } from '@/graphql/transaction'
import { formatCurrency } from '@/lib/utils'
import { getCategoryIcon } from '@/lib/icons'
import { Dialog } from '@/components'

interface CategoriesListProps {
  onEdit?: (category: any) => void
}

export function CategoriesList({ onEdit }: CategoriesListProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const { data: categoriesData, loading: categoriesLoading } = useQuery(GET_CATEGORIES_QUERY)
  const { data: transactionsData, loading: transactionsLoading } = useQuery(GET_TRANSACTIONS_QUERY)

  const [deleteCategory, { loading: deleting }] = useMutation(DELETE_CATEGORY_MUTATION, {
    refetchQueries: [{ query: GET_CATEGORIES_QUERY }, { query: GET_TRANSACTIONS_QUERY }],
    onCompleted: () => {
      setDeleteId(null)
    },
    onError: (error) => {
      alert(`Erro ao deletar: ${error.message}`)
    },
  })

  if (categoriesLoading || transactionsLoading) {
    return <div className="text-center py-8 text-neutral-600">Carregando...</div>
  }

  const categories = categoriesData?.categories || []
  const transactions = transactionsData?.transactions || []

  const statsByCategory = new Map<string, { count: number; total: number }>()

  transactions.forEach((transaction: any) => {
    const categoryId = transaction.category?.id
    if (!categoryId) return

    const current = statsByCategory.get(categoryId) || { count: 0, total: 0 }
    statsByCategory.set(categoryId, {
      count: current.count + 1,
      total: current.total + Math.abs(transaction.value),
    })
  })

  if (!categories || categories.length === 0) {
    return <div className="text-center py-8 text-neutral-600">Nenhuma categoria encontrada</div>
  }

  const handleDelete = (id: string) => {
    deleteCategory({ variables: { id } })
  }

  const categoryToDelete = categories.find((c: any) => c.id === deleteId)

  return (
    <>
      <div className="space-y-3">
        {categories.map((category: any) => {
          const stats = statsByCategory.get(category.id) || { count: 0, total: 0 }
          const pillBg = category.color ? `${category.color}22` : '#F5F5F4'
          const pillText = category.color || '#57534E'

          const iconSrc = getCategoryIcon(category.icon)

          return (
            <div key={category.id} className="flex items-center justify-between group">
              <div className="flex items-center gap-2">
                {iconSrc && (
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: pillBg }}>
                    <img src={iconSrc} alt="" className="w-5 h-5" style={{ filter: category.color ? `brightness(0) saturate(100%)` : undefined }} />
                  </div>
                )}
                <span
                  className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: pillBg, color: pillText }}
                >
                  {category.title}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-neutral-500">{stats.count} itens</span>
                  <span className="font-semibold text-neutral-900">{formatCurrency(stats.total)}</span>
                </div>
                
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(category)}
                      className="p-1.5 text-neutral-600 hover:text-brand-600 hover:bg-brand-50 rounded transition-colors"
                      title="Editar"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                  )}
                  <button
                    onClick={() => setDeleteId(category.id)}
                    className="p-1.5 text-neutral-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Deletar"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <Dialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)} title="Confirmar exclusão">
        <div>
          <p className="text-neutral-600 mb-4">
            Tem certeza que deseja deletar a categoria <strong>{categoryToDelete?.title}</strong>?
          </p>
          {categoryToDelete && statsByCategory.get(categoryToDelete.id) && statsByCategory.get(categoryToDelete.id)!.count > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-yellow-800">
                ⚠️ Esta categoria possui <strong>{statsByCategory.get(categoryToDelete.id)!.count} transações</strong> associadas que também serão deletadas.
              </p>
            </div>
          )}
          <p className="text-sm text-neutral-500 mb-6">Esta ação não pode ser desfeita.</p>
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => setDeleteId(null)}
              className="px-4 py-2 text-neutral-700 hover:bg-neutral-100 rounded-lg transition-colors"
              disabled={deleting}
            >
              Cancelar
            </button>
            <button
              onClick={() => deleteId && handleDelete(deleteId)}
              className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors disabled:opacity-50"
              disabled={deleting}
            >
              {deleting ? 'Deletando...' : 'Deletar'}
            </button>
          </div>
        </div>
      </Dialog>
    </>
  )
}
