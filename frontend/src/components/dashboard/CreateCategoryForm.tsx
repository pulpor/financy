import { useMutation } from '@apollo/client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button, Input } from '@/components'
import { CREATE_CATEGORY_MUTATION, UPDATE_CATEGORY_MUTATION, GET_CATEGORIES_QUERY } from '@/graphql/category'
import walletIcon from '@/img/icons/wallet.svg'
import carIcon from '@/img/icons/car-front.svg'
import heartIcon from '@/img/icons/heart-pulse.svg'
import utensilsIcon from '@/img/icons/utensils.svg'
import cartIcon from '@/img/icons/shopping-cart.svg'
import giftIcon from '@/img/icons/gift.svg'
import piggyBankIcon from '@/img/icons/piggy-bank.svg'
import houseIcon from '@/img/icons/house.svg'
import toolIcon from '@/img/icons/tool-case.svg'
import bookIcon from '@/img/icons/book-open.svg'
import pawIcon from '@/img/icons/paw-print.svg'
import ticketIcon from '@/img/icons/ticket.svg'

const categorySchema = z.object({
  title: z.string().min(3, 'Título deve ter pelo menos 3 caracteres'),
  icon: z.string().optional(),
  color: z.string().optional(),
  description: z.string().optional(),
})

type CategoryFormData = z.infer<typeof categorySchema>

interface CreateCategoryFormProps {
  onSuccess: () => void
  category?: any
  isEditing?: boolean
}

const COLORS = [
  '#1e6e46', // verde brand
  '#4D96FF', // azul
  '#9D48D2', // roxo
  '#F72585', // pink
  '#FF3131', // vermelho
  '#FF8C42', // laranja
  '#FFD93D', // amarelo
  '#FBBF24', // dourado
]

const ICONS = [
  { name: 'wallet', icon: walletIcon },
  { name: 'car-front', icon: carIcon },
  { name: 'heart-pulse', icon: heartIcon },
  { name: 'utensils', icon: utensilsIcon },
  { name: 'shopping-cart', icon: cartIcon },
  { name: 'gift', icon: giftIcon },
  { name: 'piggy-bank', icon: piggyBankIcon },
  { name: 'house', icon: houseIcon },
  { name: 'tool-case', icon: toolIcon },
  { name: 'book-open', icon: bookIcon },
  { name: 'paw-print', icon: pawIcon },
  { name: 'ticket', icon: ticketIcon },
]

export function CreateCategoryForm({ onSuccess, category, isEditing }: CreateCategoryFormProps) {
  const { register, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: isEditing ? {
      title: category?.title,
      icon: category?.icon,
      color: category?.color,
      description: category?.description,
    } : {
      color: COLORS[0],
      icon: ICONS[0].name,
    },
  })

  const selectedColor = watch('color')
  const selectedIcon = watch('icon')

  const [createCategory, { loading: createLoading }] = useMutation(CREATE_CATEGORY_MUTATION, {
    refetchQueries: [{ query: GET_CATEGORIES_QUERY }],
    onCompleted: () => {
      reset()
      onSuccess()
    },
  })

  const [updateCategory, { loading: updateLoading }] = useMutation(UPDATE_CATEGORY_MUTATION, {
    refetchQueries: [{ query: GET_CATEGORIES_QUERY }],
    onCompleted: () => {
      reset()
      onSuccess()
    },
  })

  const loading = createLoading || updateLoading

  const onSubmit = handleSubmit(async (data) => {
    if (isEditing && category) {
      await updateCategory({
        variables: {
          id: category.id,
          title: data.title,
          icon: data.icon,
          color: data.color,
          description: data.description,
        },
      })
    } else {
      await createCategory({
        variables: {
          title: data.title,
          icon: data.icon,
          color: data.color,
          description: data.description,
        },
      })
    }
  })

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <Input
        label="Título"
        placeholder="Ex. Alimentação"
        {...register('title')}
        error={errors.title?.message}
      />

      <Input
        label="Descrição"
        placeholder="Descrição da categoria"
        {...register('description')}
        error={errors.description?.message}
      />
      <p className="text-xs text-neutral-500 -mt-3">Opcional</p>

      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-3">Ícone</label>
        <div className="grid grid-cols-6 gap-2">
          {ICONS.map((iconObj) => (
            <button
              key={iconObj.name}
              type="button"
              onClick={() => setValue('icon', iconObj.name)}
              className={`p-3 border-2 rounded-lg transition-all ${
                selectedIcon === iconObj.name
                  ? 'border-brand-600 bg-brand-50'
                  : 'border-neutral-300 hover:border-neutral-400'
              }`}
            >
              <img src={iconObj.icon} alt={iconObj.name} className="w-6 h-6 mx-auto" />
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-3">Cor</label>
        <div className="flex gap-3">
          {COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setValue('color', color)}
              className={`w-12 h-12 rounded-lg border-4 transition-all ${
                selectedColor === color ? 'border-neutral-900 scale-110' : 'border-white shadow-md'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      <Button type="submit" variant="primary" className="w-full" isLoading={loading}>
        Salvar
      </Button>
    </form>
  )
}
