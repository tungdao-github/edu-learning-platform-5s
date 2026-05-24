using System;
using System.IO;
using System.Collections;
using System.Collections.Generic;
using System.Runtime.Serialization;
using ServiceStack;
using ServiceStack.DataAnnotations;
using MyProject;

namespace MyProject.ServiceModel;

[Tag("Commerce")]
[AutoApply(Behavior.AuditQuery)]
[ValidateIsAuthenticated]
public class QueryOrders : QueryDb<Order>
{
    public int? Id { get; set; }
    public List<int>? Ids { get; set; }
}

[Tag("Commerce")]
[AutoApply(Behavior.AuditCreate)]
[ValidateIsAuthenticated]
public class CreateOrder : ICreateDb<Order>, IReturn<IdResponse>
{
    [ValidateNotEmpty]
    public string StudentId { get; set; }
    [ValidateGreaterThan(0)]
    public decimal Total { get; set; }
    [ValidateNotEmpty]
    public string Currency { get; set; }
    [ValidateNotEmpty]
    public string PaymentProvider { get; set; }
    public OrderStatus Status { get; set; }
    public string? ProviderTransactionId { get; set; }
}

[Tag("Commerce")]
[AutoApply(Behavior.AuditModify)]
[ValidateIsAuthenticated]
public class UpdateOrder : IPatchDb<Order>, IReturn<IdResponse>
{
    public int Id { get; set; }
    public string? StudentId { get; set; }
    [ValidateGreaterThan(0)]
    public decimal? Total { get; set; }
    public string? Currency { get; set; }
    public string? PaymentProvider { get; set; }
    public OrderStatus? Status { get; set; }
    public string? ProviderTransactionId { get; set; }
}

[Tag("Commerce")]
[AutoApply(Behavior.AuditSoftDelete)]
[ValidateHasRole("Admin")]
[ValidateIsAuthenticated]
public class DeleteOrder : IDeleteDb<Order>, IReturnVoid
{
    public int? Id { get; set; }
    public List<int>? Ids { get; set; }
}

[Tag("Commerce")]
[AutoApply(Behavior.AuditQuery)]
[ValidateHasRole("Admin")]
public class QueryCoupons : QueryDb<Coupon>
{
    public int? Id { get; set; }
    public List<int>? Ids { get; set; }
}

[Tag("Commerce")]
[AutoApply(Behavior.AuditCreate)]
[ValidateHasRole("Admin")]
public class CreateCoupon : ICreateDb<Coupon>, IReturn<IdResponse>
{
    [ValidateNotEmpty]
    public string Code { get; set; }
    public DiscountType DiscountType { get; set; }
    [ValidateGreaterThan(0)]
    public decimal DiscountValue { get; set; }
    public decimal? MinimumOrderValue { get; set; }
    public DateTime? ActiveFrom { get; set; }
    public DateTime? ActiveTo { get; set; }
    public int? UsageLimit { get; set; }
    public int UsedCount { get; set; }
    public bool IsActive { get; set; }
}

[Tag("Commerce")]
[AutoApply(Behavior.AuditModify)]
[ValidateHasRole("Admin")]
public class UpdateCoupon : IPatchDb<Coupon>, IReturn<IdResponse>
{
    public int Id { get; set; }
    public string? Code { get; set; }
    public DiscountType? DiscountType { get; set; }
    [ValidateGreaterThan(0)]
    public decimal? DiscountValue { get; set; }
    public decimal? MinimumOrderValue { get; set; }
    public DateTime? ActiveFrom { get; set; }
    public DateTime? ActiveTo { get; set; }
    public int? UsageLimit { get; set; }
    public int? UsedCount { get; set; }
    public bool? IsActive { get; set; }
}

[Tag("Commerce")]
[AutoApply(Behavior.AuditSoftDelete)]
[ValidateHasRole("Admin")]
[ValidateHasRole("Admin")]
public class DeleteCoupon : IDeleteDb<Coupon>, IReturnVoid
{
    public int? Id { get; set; }
    public List<int>? Ids { get; set; }
}


[Icon(Svg="<svg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 24 24'><g fill='none' stroke='currentColor' stroke-width='2'><rect width='14' height='17' x='5' y='4' rx='2'/><path stroke-linecap='round' d='M9 9h6m-6 4h6m-6 4h4'/></g></svg>")]
public class Order : AuditBase
{
    [AutoIncrement]
    public int Id { get; set; }
    public string StudentId { get; set; }
    public decimal Total { get; set; }
    public string Currency { get; set; }
    public string PaymentProvider { get; set; }
    public OrderStatus Status { get; set; }
    public string? ProviderTransactionId { get; set; }
}

[Icon(Svg="<svg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 24 24'><path fill='currentColor' d='M2 9.5V4a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v5.5a2.5 2.5 0 1 0 0 5V20a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-5.5a2.5 2.5 0 1 0 0-5zm2-1.532a4.5 4.5 0 0 1 0 8.064V19h16v-2.968a4.5 4.5 0 0 1 0-8.064V5H4v2.968zM9 9h6v2H9V9zm0 4h6v2H9v-2z' /></svg>")]
public class Coupon : AuditBase
{
    [AutoIncrement]
    public int Id { get; set; }
    [Index(Unique=true)]
    public string Code { get; set; }
    public DiscountType DiscountType { get; set; }
    public decimal DiscountValue { get; set; }
    public decimal? MinimumOrderValue { get; set; }
    public DateTime? ActiveFrom { get; set; }
    public DateTime? ActiveTo { get; set; }
    public int? UsageLimit { get; set; }
    public int UsedCount { get; set; }
    public bool IsActive { get; set; }
}


public enum OrderStatus
{
    Pending,
    Success,
    Failed,
    Refunded,
}

public enum DiscountType
{
    Percent,
    FixedAmount,
}

