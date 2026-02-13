import { useQuery } from '@apollo/client'
import { GET_TRANSACTIONS_QUERY } from '@/graphql/transaction'
import { formatCurrency } from '@/lib/utils'
import walletIcon from '@/img/icons/wallet.svg'
import circleArrowUpIcon from '@/img/icons/circle-arrow-up.svg'
import circleArrowDownIcon from '@/img/icons/circle-arrow-down.svg'

export function BalanceCard() {
  const { data, loading } = useQuery(GET_TRANSACTIONS_QUERY)

  if (loading) {
    return <div className="card text-center py-8">Carregando...</div>
  }

  const transactions = data?.transactions || []

  const income = transactions
    .filter((t: any) => t.type === 'income')
    .reduce((sum: number, t: any) => sum + t.value, 0)

  const expenses = transactions
    .filter((t: any) => t.type === 'expense')
    .reduce((sum: number, t: any) => sum + t.value, 0)

  const balance = income - expenses

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="card p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-lg flex items-center justify-center\" style={{ backgroundColor: '#E8F5E9' }}>
              <img src={walletIcon} alt="" className="w-6 h-6" style={{ filter: 'brightness(0) saturate(100%) invert(40%) sepia(90%) saturate(500%) hue-rotate(90deg)' }} />
            </div>
          </div>
        </div>
        <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2">Saldo Total</p>
        <p className={`text-3xl font-bold ${balance >= 0 ? 'text-neutral-900' : 'text-red-600'}`}>
          {formatCurrency(balance)}
        </p>
      </div>

      <div className="card p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-lg flex items-center justify-center\" style={{ backgroundColor: '#E8F5E9' }}>
              <img src={circleArrowUpIcon} alt="" className="w-6 h-6" style={{ filter: 'brightness(0) saturate(100%) invert(40%) sepia(90%) saturate(500%) hue-rotate(90deg)' }} />
            </div>
          </div>
        </div>
        <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2">Receitas do Mês</p>
        <p className="text-3xl font-bold text-neutral-900">{formatCurrency(income)}</p>
      </div>

      <div className="card p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-lg flex items-center justify-center\" style={{ backgroundColor: '#FFEBEE' }}>
              <img src={circleArrowDownIcon} alt="" className="w-6 h-6" style={{ filter: 'brightness(0) saturate(100%) invert(30%) sepia(90%) saturate(2000%) hue-rotate(340deg)' }} />
            </div>
          </div>
        </div>
        <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2">Despesas do Mês</p>
        <p className="text-3xl font-bold text-neutral-900">{formatCurrency(expenses)}</p>
      </div>
    </div>
  )
}
