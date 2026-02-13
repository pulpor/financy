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
import baggageIcon from '@/img/icons/baggage-claim.svg'
import briefcaseIcon from '@/img/icons/briefcase-business.svg'
import dumbbellIcon from '@/img/icons/dumbbell.svg'
import mailboxIcon from '@/img/icons/mailbox.svg'
import receiptIcon from '@/img/icons/receipt-text.svg'
import tagIcon from '@/img/icons/tag.svg'

export const ICON_MAP: Record<string, string> = {
  'wallet': walletIcon,
  'car-front': carIcon,
  'heart-pulse': heartIcon,
  'utensils': utensilsIcon,
  'shopping-cart': cartIcon,
  'gift': giftIcon,
  'piggy-bank': piggyBankIcon,
  'house': houseIcon,
  'tool-case': toolIcon,
  'book-open': bookIcon,
  'paw-print': pawIcon,
  'ticket': ticketIcon,
  'baggage-claim': baggageIcon,
  'briefcase-business': briefcaseIcon,
  'dumbbell': dumbbellIcon,
  'mailbox': mailboxIcon,
  'receipt-text': receiptIcon,
  'tag': tagIcon,
}

export function getCategoryIcon(iconName?: string | null): string | null {
  if (!iconName) return null
  return ICON_MAP[iconName] || null
}
