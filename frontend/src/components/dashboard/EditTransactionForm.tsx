import { useMutation, useQuery } from '@apollo/client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button, Input } from '@/components'
import { UPDATE_TRANSACTION_MUTATION, GET_TRANSACTIONS_QUERY } from '@/graphql/transaction'
import { GET_CATEGORIES_QUERY } from '@/graphql/category'

const transactionSchema = z.object({
  description: z.string().min(3, 'Descrição deve ter pelo menos 3 caracteres'),
  value: z.coerce.number().positive('Valor deve ser maior que 0'),
  type: z.enum(['income', 'expense']),
  categoryId: z.string().min(1, 'Selecione uma categoria'),
  date: z.string(),
})

type TransactionFormData = z.infer<typeof transactionSchema>

interface EditTransactionFormProps {
  transaction: any
  onSuccess: () => void
}

export function EditTransactionForm({ transaction, onSuccess }: EditTransactionFormProps) {
  const { data: categoriesData } = useQuery(GET_CATEGORIES_QUERY)

  const formatDateForInput = (dateStr: string | Date) => {
    try {
      const date = typeof dateStr === 'string' ? new Date(dateStr) : dateStr
      if (isNaN(date.getTime())) return ''
      return date.toISOString().split('T')[0]
    } catch {
      return ''
    }
  }

  const { register, handleSubmit, formState: { errors }, reset } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      description: transaction.description,
      value: transaction.value,
      type: transaction.type,
      categoryId: transaction.categoryId,
      date: formatDateForInput(transaction.date),
    },
  })

  const [updateTransaction, { loading }] = useMutation(UPDATE_TRANSACTION_MUTATION, {
    refetchQueries: [{ query: GET_TRANSACTIONS_QUERY }],
    onCompleted: () => {
      reset()
      onSuccess()
    },
  })

  const onSubmit = handleSubmit(async (data) => {
    await updateTransaction({
      variables: {
        id: transaction.id,
        description: data.description,
        value: parseFloat(data.value.toString()),
        type: data.type,
        categoryId: data.categoryId,
        date: data.date,
      },
    })
  })

  const categories = categoriesData?.categories || []

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input
        label="Descrição"
        placeholder="Ex: Almoço"
        {...register('description')}
        error={errors.description?.message}
      />

      <Input
        label="Valor"
        type="number"
        step="0.01"
        placeholder="0.00"
        {...register('value')}
        error={errors.value?.message}
      />

      <div>
        <label className="label">Tipo</label>
        <select
          {...register('type')}
          className="input"
        >
          <option value="expense">Despesa</option>
          <option value="income">Receita</option>
        </select>
      </div>

      <div>
        <label className="label">Categoria</label>
        <select
          {...register('categoryId')}
          className="input"
        >
          <option value="">Selecione uma categoria</option>
          {categories.map((cat: any) => (
            <option key={cat.id} value={cat.id}>
              {cat.icon && `${cat.icon} `}{cat.title}
            </option>
          ))}
        </select>
        {errors.categoryId && <p className="text-sm text-red-600 mt-1">{errors.categoryId.message}</p>}
      </div>

      <Input
        label="Data"
        type="date"
        {...register('date')}
        error={errors.date?.message}
      />

      <Button type="submit" variant="primary" className="w-full" isLoading={loading}>
        Salvar Transação
      </Button>
    </form>
  )
}
