import { useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { DELETE_TRANSACTION_MUTATION, GET_TRANSACTIONS_QUERY } from '@/graphql/transaction'
import { formatCurrency, formatDate } from '@/lib/utils'
import { getCategoryIcon } from '@/lib/icons'
import { Dialog } from '@/components'

interface TransactionsListProps {
  limit?: number
  onEdit?: (transaction: any) => void
}

export function TransactionsList({ limit, onEdit }: TransactionsListProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const { data, loading } = useQuery(GET_TRANSACTIONS_QUERY)

  const [deleteTransaction, { loading: deleting }] = useMutation(DELETE_TRANSACTION_MUTATION, {
    refetchQueries: [{ query: GET_TRANSACTIONS_QUERY }],
    onCompleted: () => {
      setDeleteId(null)
    },
    onError: (error) => {
      alert(`Erro ao deletar: ${error.message}`)
    },
  })

  if (loading) {
    return <div className="text-center py-8 text-neutral-600">Carregando...</div>
  }

  const transactions = limit ? data?.transactions?.slice(0, limit) : data?.transactions

  if (!transactions || transactions.length === 0) {
    return <div className="text-center py-8 text-neutral-600">Nenhuma transação encontrada</div>
  }

  const handleDelete = (id: string) => {
    deleteTransaction({ variables: { id } })
  }

  return (
    <>
      <div className="divide-y divide-neutral-100">
        {transactions.map((transaction: any) => {
          const categoryColor = transaction.category?.color
          const categoryBg = categoryColor ? `${categoryColor}22` : '#F5F5F4'
          const categoryText = categoryColor || '#57534E'
          const iconSrc = getCategoryIcon(transaction.category?.icon)

          return (
            <div key={transaction.id} className="flex items-center justify-between py-3 group">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: categoryBg }}>
                  {iconSrc ? (
                    <img src={iconSrc} alt="" className="w-6 h-6" />
                  ) : (
                    <span className="text-xl">📌</span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-neutral-900 truncate">{transaction.description}</p>
                  <p className="text-xs text-neutral-500">{formatDate(transaction.date)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: categoryBg, color: categoryText }}
                >
                  {transaction.category?.title || 'Sem categoria'}
                </span>
                <span className={`text-sm font-semibold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.value)}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${transaction.type === 'income' ? 'bg-green-500' : 'bg-red-500'}`}
                />
                
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(transaction)}
                      className="p-1.5 text-neutral-600 hover:text-brand-600 hover:bg-brand-50 rounded transition-colors"
                      title="Editar"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                  )}
                  <button
                    onClick={() => setDeleteId(transaction.id)}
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
          <p className="text-neutral-600 mb-6">
            Tem certeza que deseja deletar esta transação? Esta ação não pode ser desfeita.
          </p>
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
