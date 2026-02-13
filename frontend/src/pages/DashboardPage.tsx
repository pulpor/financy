import { useState, useMemo } from 'react'
import { useQuery, useMutation } from '@apollo/client'
import { ME_QUERY } from '@/graphql/auth'
import { Dialog, Button, Input } from '@/components'
import { TransactionsList } from '@/components/dashboard/TransactionsList'
import { CategoriesList } from '@/components/dashboard/CategoriesList'
import { BalanceCard } from '@/components/dashboard/BalanceCard'
import { CreateTransactionForm } from '@/components/dashboard/CreateTransactionForm'
import { EditTransactionForm } from '@/components/dashboard/EditTransactionForm'
import { CreateCategoryForm } from '@/components/dashboard/CreateCategoryForm'
import { GET_TRANSACTIONS_QUERY, DELETE_TRANSACTION_MUTATION } from '@/graphql/transaction'
import { GET_CATEGORIES_QUERY, DELETE_CATEGORY_MUTATION } from '@/graphql/category'
import { formatCurrency, formatDate } from '@/lib/utils'
import { getCategoryIcon } from '@/lib/icons'
import logoImg from '@/img/Logo.png'
import vectorImg from '@/img/Vector.png'

export function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'categories' | 'profile'>('overview')
  const [isCreateTransactionOpen, setIsCreateTransactionOpen] = useState(false)
  const [isCreateCategoryOpen, setIsCreateCategoryOpen] = useState(false)
  const [isEditTransactionOpen, setIsEditTransactionOpen] = useState(false)
  const [isEditCategoryOpen, setIsEditCategoryOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<any>(null)
  const [editingCategory, setEditingCategory] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [filterPeriod, setFilterPeriod] = useState('')

  const { data, loading: meLoading } = useQuery(ME_QUERY)
  const { data: transactionsData } = useQuery(GET_TRANSACTIONS_QUERY)
  const { data: categoriesData } = useQuery(GET_CATEGORIES_QUERY)
  const [deleteTransaction] = useMutation(DELETE_TRANSACTION_MUTATION, {
    refetchQueries: [{ query: GET_TRANSACTIONS_QUERY }],
  })
  const [deleteCategory] = useMutation(DELETE_CATEGORY_MUTATION, {
    refetchQueries: [{ query: GET_CATEGORIES_QUERY }],
  })

  const userInitials = data?.me?.name
    ?.split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part: string) => part[0]?.toUpperCase())
    .join('') || 'CT'

  const filteredTransactions = useMemo(() => {
    if (!transactionsData?.transactions) return []

    return transactionsData.transactions.filter((transaction: any) => {
      const matchesSearch = transaction.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesType = filterType === 'all' || transaction.type === filterType
      const matchesCategory = filterCategory === 'all' || transaction.category?.id === filterCategory

      let matchesPeriod = true
      if (filterPeriod) {
        const txDate = new Date(transaction.date)
        const [year, month] = filterPeriod.split('-')
        matchesPeriod =
          txDate.getMonth() === parseInt(month) - 1 &&
          txDate.getFullYear() === parseInt(year)
      }

      return matchesSearch && matchesType && matchesCategory && matchesPeriod
    })
  }, [transactionsData, searchQuery, filterType, filterCategory, filterPeriod])

  const itemsPerPage = 8
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage)
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleDeleteTransaction = async (id: string) => {
    if (window.confirm('Tem certeza que deseja deletar esta transação?')) {
      await deleteTransaction({ variables: { id } })
    }
  }

  const handleEditTransaction = (transaction: any) => {
    setEditingTransaction(transaction)
    setIsEditTransactionOpen(true)
  }

  const handleDeleteCategory = async (id: string) => {
    if (window.confirm('Tem certeza que deseja deletar esta categoria?')) {
      await deleteCategory({ variables: { id } })
    }
  }

  const handleEditCategory = (category: any) => {
    setEditingCategory(category)
    setIsEditCategoryOpen(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    window.location.reload()
  }

  if (meLoading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f7f9fa' }}>
      {/* Header */}
      <header className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="Financy" className="h-9 w-9" />
            <img src={vectorImg} alt="Financy" className="h-5" />
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`text-sm font-medium transition-colors ${
                activeTab === 'overview'
                  ? 'text-brand-600'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={`text-sm font-medium transition-colors ${
                activeTab === 'transactions'
                  ? 'text-brand-600'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Transações
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`text-sm font-medium transition-colors ${
                activeTab === 'categories'
                  ? 'text-brand-600'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Categorias
            </button>
          </nav>

          <button
            onClick={() => setActiveTab('profile')}
            className="h-10 w-10 rounded-full bg-neutral-200 flex items-center justify-center text-sm font-semibold text-neutral-700 hover:bg-neutral-300 transition-colors"
          >
            {userInitials}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <BalanceCard />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="card p-0 lg:col-span-2">
                <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100">
                  <h2 className="text-sm font-semibold text-neutral-900 uppercase tracking-wide">
                    Transações Recentes
                  </h2>
                  <button
                    onClick={() => setActiveTab('transactions')}
                    className="text-xs font-medium text-brand-700 hover:text-brand-800"
                  >
                    Ver todas
                  </button>
                </div>
                <div className="px-5">
                  <TransactionsList limit={5} onEdit={handleEditTransaction} />
                </div>
                <button
                  onClick={() => setIsCreateTransactionOpen(true)}
                  className="w-full border-t border-neutral-100 py-3 text-sm font-medium text-brand-700 hover:text-brand-800"
                >
                  + Nova transação
                </button>
              </div>

              <div className="card p-0">
                <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100">
                  <h2 className="text-sm font-semibold text-neutral-900 uppercase tracking-wide">Categorias</h2>
                  <button
                    onClick={() => setActiveTab('categories')}
                    className="text-xs font-medium text-brand-700 hover:text-brand-800"
                  >
                    Gerenciar
                  </button>
                </div>
                <div className="px-5 py-4">
                  <CategoriesList onEdit={handleEditCategory} />
                </div>
                <button
                  onClick={() => setIsCreateCategoryOpen(true)}
                  className="w-full border-t border-neutral-100 py-3 text-sm font-medium text-brand-700 hover:text-brand-800"
                >
                  + Nova categoria
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-neutral-900">Transações</h2>
                <p className="text-sm text-neutral-500 mt-1">Gerencie todas as suas transações financeiras</p>
              </div>
              <Button
                variant="primary"
                onClick={() => setIsCreateTransactionOpen(true)}
              >
                + Nova transação
              </Button>
            </div>

            {/* Filters */}
            <div className="card space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="label">Buscar</label>
                  <Input
                    placeholder="Buscar por descrição"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value)
                      setCurrentPage(1)
                    }}
                  />
                </div>

                <div>
                  <label className="label">Tipo</label>
                  <select
                    value={filterType}
                    onChange={(e) => {
                      setFilterType(e.target.value as any)
                      setCurrentPage(1)
                    }}
                    className="input"
                  >
                    <option value="all">Todos</option>
                    <option value="income">Receita</option>
                    <option value="expense">Despesa</option>
                  </select>
                </div>

                <div>
                  <label className="label">Categoria</label>
                  <select
                    value={filterCategory}
                    onChange={(e) => {
                      setFilterCategory(e.target.value)
                      setCurrentPage(1)
                    }}
                    className="input"
                  >
                    <option value="all">Todos</option>
                    {categoriesData?.categories?.map((cat: any) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.icon && `${cat.icon} `}{cat.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="label">Período</label>
                  <input
                    type="month"
                    value={filterPeriod}
                    onChange={(e) => {
                      setFilterPeriod(e.target.value)
                      setCurrentPage(1)
                    }}
                    className="input"
                  />
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="card p-0 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200 bg-neutral-50">
                      <th className="px-4 py-3 text-left font-semibold text-neutral-700 text-xs uppercase tracking-wide">
                        Descrição
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-neutral-700 text-xs uppercase tracking-wide">
                        Data
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-neutral-700 text-xs uppercase tracking-wide">
                        Categoria
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-neutral-700 text-xs uppercase tracking-wide">
                        Tipo
                      </th>
                      <th className="px-4 py-3 text-right font-semibold text-neutral-700 text-xs uppercase tracking-wide">
                        Valor
                      </th>
                      <th className="px-4 py-3 text-center font-semibold text-neutral-700 text-xs uppercase tracking-wide">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {paginatedTransactions.map((transaction: any) => {
                      const iconSrc = getCategoryIcon(transaction.category?.icon)
                      const categoryBg = transaction.category?.color ? `${transaction.category.color}22` : '#F5F5F4'
                      
                      return (
                        <tr key={transaction.id} className="hover:bg-neutral-50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="h-8 w-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: categoryBg }}>
                                {iconSrc ? (
                                  <img src={iconSrc} alt="" className="w-5 h-5" />
                                ) : (
                                  <span className="text-base">📌</span>
                                )}
                              </div>
                              <span className="font-medium text-neutral-900">{transaction.description}</span>
                            </div>
                          </td>
                        <td className="px-4 py-3 text-neutral-600">{formatDate(transaction.date)}</td>
                        <td className="px-4 py-3">
                          <span
                            className="text-xs font-medium px-2.5 py-1 rounded-full"
                            style={{
                              backgroundColor: `${transaction.category?.color}22` || '#F5F5F4',
                              color: transaction.category?.color || '#57534E',
                            }}
                          >
                            {transaction.category?.title || 'Sem categoria'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1 w-fit ${
                              transaction.type === 'income'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-current"></span>
                            {transaction.type === 'income' ? 'Entrada' : 'Saída'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span
                            className={`font-semibold ${
                              transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                            }`}
                          >
                            {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.value)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleDeleteTransaction(transaction.id)}
                              className="text-neutral-400 hover:text-red-600 transition-colors"
                              title="Deletar"
                            >
                              🗑️
                            </button>
                            <button
                              onClick={() => handleEditTransaction(transaction)}
                              className="text-neutral-400 hover:text-brand-600 transition-colors"
                              title="Editar"
                            >
                              ✏️
                            </button>
                          </div>
                        </td>
                      </tr>
                      )
                    })}
                  </tbody>
                </table>

                {paginatedTransactions.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-neutral-500">Nenhuma transação encontrada</p>
                  </div>
                )}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between px-4 py-3 border-t border-neutral-100 bg-neutral-50 text-sm">
                  <span className="text-neutral-600">
                    {filteredTransactions.length > 0
                      ? `${(currentPage - 1) * itemsPerPage + 1} a ${Math.min(currentPage * itemsPerPage, filteredTransactions.length)} de ${filteredTransactions.length} resultados`
                      : 'Nenhum resultado'}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="px-2 py-1 text-neutral-600 hover:text-neutral-900 disabled:text-neutral-300"
                    >
                      ←
                    </button>
                    {Array.from({ length: Math.min(3, totalPages) }, (_, i) => {
                      const page = i + 1
                      return (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                            currentPage === page
                              ? 'bg-brand-700 text-white'
                              : 'text-neutral-600 hover:bg-neutral-200'
                          }`}
                        >
                          {page}
                        </button>
                      )
                    })}
                    {totalPages > 3 && <span className="text-neutral-400">...</span>}
                    <button
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="px-2 py-1 text-neutral-600 hover:text-neutral-900 disabled:text-neutral-300"
                    >
                      →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-neutral-900">Categorias</h2>
                <p className="text-sm text-neutral-500 mt-1">Organize suas transações por categorias</p>
              </div>
              <Button
                variant="primary"
                onClick={() => setIsCreateCategoryOpen(true)}
              >
                + Nova categoria
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="card">
                <div className="text-3xl font-bold text-neutral-900">{categoriesData?.categories?.length || 0}</div>
                <div className="text-xs text-neutral-500 uppercase tracking-wide">Total de categorias</div>
              </div>
              <div className="card">
                <div className="text-3xl font-bold text-neutral-900">{transactionsData?.transactions?.length || 0}</div>
                <div className="text-xs text-neutral-500 uppercase tracking-wide">Total de transações</div>
              </div>
              <div className="card">
                <div className="text-lg font-bold text-neutral-900">
                  {categoriesData?.categories && categoriesData.categories.length > 0
                    ? categoriesData.categories.reduce((max: any, cat: any) => {
                        const catTxCount = (transactionsData?.transactions?.filter((tx: any) => tx.category?.id === cat.id) || []).length
                        const maxTxCount = (transactionsData?.transactions?.filter((tx: any) => tx.category?.id === max.id) || []).length
                        return catTxCount > maxTxCount ? cat : max
                      }).title
                    : '-'}
                </div>
                <div className="text-xs text-neutral-500 uppercase tracking-wide">Categoria mais utilizada</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {categoriesData?.categories?.map((category: any) => {
                const categoryTransactions = transactionsData?.transactions?.filter((tx: any) => tx.category?.id === category.id) || []
                const iconSrc = getCategoryIcon(category.icon)
               
                return (
                  <div key={category.id} className="card p-4 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="h-12 w-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: category.color ? `${category.color}30` : '#f3f4f6' }}>
                        {iconSrc ? (
                          <img src={iconSrc} alt="" className="w-7 h-7" />
                        ) : (
                          <span className="text-2xl">📌</span>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleDeleteCategory(category.id)}
                          className="text-neutral-300 hover:text-red-600 transition-colors"
                          title="Deletar"
                        >
                          🗑️
                        </button>
                        <button
                          onClick={() => handleEditCategory(category)}
                          className="text-neutral-300 hover:text-brand-600 transition-colors"
                          title="Editar"
                        >
                          ✏️
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <h3 className="font-semibold text-neutral-900">{category.title}</h3>
                        <p className="text-sm text-neutral-600">{category.description || '-'}</p>
                      </div>

                      <div className="pt-2 flex items-center gap-2">
                        <span
                          className="text-xs font-medium px-2 py-1 rounded"
                          style={{
                            backgroundColor: category.color ? `${category.color}20` : '#f3f4f620',
                            color: category.color || '#71717a',
                          }}
                        >
                          {category.title}
                        </span>
                        <span className="text-sm font-medium text-neutral-600">
                          {categoryTransactions.length} items
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {!categoriesData?.categories || categoriesData.categories.length === 0 && (
              <div className="text-center py-12">
                <p className="text-neutral-500">Nenhuma categoria encontrada</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-md mx-auto">
            <div className="card p-8 text-center space-y-6">
              <div className="flex flex-col items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-neutral-200 flex items-center justify-center text-2xl font-semibold text-neutral-700">
                  {userInitials}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-neutral-900">{data?.me?.name}</h2>
                  <p className="text-sm text-neutral-500">{data?.me?.email}</p>
                </div>
              </div>

              <hr className="border-neutral-200" />

              <div className="space-y-4 text-left">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1.5">Nome completo</label>
                  <div className="flex items-center gap-3 p-3 border border-neutral-300 rounded-lg bg-neutral-50">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="text-neutral-900">{data?.me?.name}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1.5">E-mail</label>
                  <div className="flex items-center gap-3 p-3 border border-neutral-300 rounded-lg bg-neutral-50">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-neutral-900">{data?.me?.email}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-neutral-500">O e-mail não pode ser alterado</p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full py-3 rounded-xl font-semibold text-red-600 border border-red-200 hover:bg-red-50 transition-all flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Sair da conta
              </button>
            </div>
          </div>
        )}
      </main>

      <Dialog
        open={isCreateTransactionOpen}
        onOpenChange={setIsCreateTransactionOpen}
        title="Nova Transação"
      >
        <CreateTransactionForm onSuccess={() => setIsCreateTransactionOpen(false)} />
      </Dialog>

      <Dialog
        open={isEditTransactionOpen}
        onOpenChange={setIsEditTransactionOpen}
        title="Editar Transação"
      >
        {editingTransaction && (
          <EditTransactionForm
            transaction={editingTransaction}
            onSuccess={() => setIsEditTransactionOpen(false)}
          />
        )}
      </Dialog>

      <Dialog
        open={isCreateCategoryOpen}
        onOpenChange={setIsCreateCategoryOpen}
        title="Nova Categoria"
      >
        <CreateCategoryForm onSuccess={() => setIsCreateCategoryOpen(false)} />
      </Dialog>

      <Dialog
        open={isEditCategoryOpen}
        onOpenChange={setIsEditCategoryOpen}
        title="Editar Categoria"
      >
        {editingCategory && (
          <CreateCategoryForm
            category={editingCategory}
            onSuccess={() => setIsEditCategoryOpen(false)}
            isEditing
          />
        )}
      </Dialog>
    </div>
  )
}
