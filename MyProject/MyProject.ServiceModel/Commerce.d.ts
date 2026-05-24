/// <reference path="./api.d.ts" />
export type Config = {
  prompt:    "LMS Commerce Orders and Coupons"
  api:       "~/MyProject.ServiceModel/Commerce.cs"
  migration: "~/MyProject/Migrations/Migration1003.cs"
  tip:       "Remove Commerce Feature: npx okai rm Commerce.d.ts",
}

export enum OrderStatus {
  Pending,
  Success,
  Failed,
  Refunded,
}

export enum DiscountType {
  Percent,
  FixedAmount,
}

@Delete.validateHasRole("Admin")
@tag("Commerce")
@validateIsAuthenticated()
export class Order extends AuditBase {
  @autoIncrement()
  id: number
  @validateNotEmpty()
  studentId: string
  @validateGreaterThan(0)
  total: decimal
  currency: string
  paymentProvider: string
  status: OrderStatus
  providerTransactionId?: string
}

@Delete.validateHasRole("Admin")
@tag("Commerce")
@validateHasRole("Admin")
export class Coupon extends AuditBase {
  @autoIncrement()
  id: number
  @index({unique:true})
  @validateNotEmpty()
  code: string
  discountType: DiscountType
  @validateGreaterThan(0)
  discountValue: decimal
  minimumOrderValue?: decimal
  activeFrom?: DateTime
  activeTo?: DateTime
  usageLimit?: int
  usedCount: int
  isActive: bool
}
