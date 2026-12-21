import { TODAY } from '@/lib/today'

import { findTestCard, type Policy } from '../model/purchase'

export interface PurchaseRequest {
  purchaseId: string
  cardNumber: string
  amount: number
}

export interface PurchaseService {
  purchase(request: PurchaseRequest): Promise<Policy>
}

export class CardDeclinedError extends Error {}

/** Stands in for a payment provider. One purchase id can only ever pay once. */
export class SimulatedPurchaseService implements PurchaseService {
  private readonly purchases = new Map<string, Promise<Policy>>()
  private readonly delayMs: number

  constructor(delayMs = 2200) {
    this.delayMs = delayMs
  }

  purchase(request: PurchaseRequest) {
    const existing = this.purchases.get(request.purchaseId)
    if (existing) return existing

    const purchase = this.takePayment(request)
    this.purchases.set(request.purchaseId, purchase)
    purchase.catch(() => this.purchases.delete(request.purchaseId))
    return purchase
  }

  private async takePayment({
    cardNumber,
    amount,
  }: PurchaseRequest): Promise<Policy> {
    await new Promise((resolve) => setTimeout(resolve, this.delayMs))
    const card = findTestCard(cardNumber)
    if (!card || card.isDeclined) throw new CardDeclinedError()
    return {
      reference: 'DEMO-WB-001',
      paidOn: TODAY,
      amountPaid: amount,
      cardEnding: card.number.slice(-4),
    }
  }
}
