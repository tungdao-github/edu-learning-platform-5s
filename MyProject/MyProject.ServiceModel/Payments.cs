using ServiceStack;
using ServiceStack.DataAnnotations;

namespace MyProject.ServiceModel;

public class QueryPayments : QueryDb<Payment>
{
    public int? StudentId { get; set; }
    public string? Status { get; set; }
}

public class GetPayment : IGet, IReturn<GetPaymentResponse>
{
    [ValidateGreaterThan(0)]
    public int Id { get; set; }
}

public class GetPaymentResponse
{
    public Payment Result { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}

[ValidateIsAuthenticated]
public class CreatePayment : ICreateDb<Payment>, IReturn<CreatePaymentResponse>
{
    [ValidateGreaterThan(0)]
    public int CourseId { get; set; }
    
    public decimal Amount { get; set; }
    
    public string PaymentMethod { get; set; } // MoMo, VNPay, ZaloPay, etc.
    
    public string CouponCode { get; set; }
}

public class CreatePaymentResponse
{
    public int PaymentId { get; set; }
    public string PaymentUrl { get; set; }
    public string TransactionId { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}

public class PaymentCallback : IReturnVoid
{
    public string TransactionId { get; set; }
    public string Status { get; set; } // Success, Failed, Pending
    public Dictionary<string, string> CallbackData { get; set; }
}

[Alias("Payments")]
public class Payment
{
    [AutoIncrement]
    public int Id { get; set; }
    
    public int StudentId { get; set; }
    
    public int CourseId { get; set; }
    
    public decimal Amount { get; set; }
    
    public decimal DiscountAmount { get; set; }
    
    public decimal FinalAmount { get; set; }
    
    public string CouponCode { get; set; }
    
    [Required]
    public string PaymentMethod { get; set; } // MoMo, VNPay, ZaloPay, Stripe, etc.
    
    [Default("Pending")]
    public string Status { get; set; } // Pending, Success, Failed, Refunded
    
    public string TransactionId { get; set; }
    
    public string ReceiptUrl { get; set; }
    
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
    
    public DateTime PaidDate { get; set; }
    
    public string Notes { get; set; }
}

public class ValidateCoupon : IGet, IReturn<ValidateCouponResponse>
{
    public string Code { get; set; }
    
    public decimal CartTotal { get; set; }
}

public class ValidateCouponResponse
{
    public bool IsValid { get; set; }
    public Coupon Coupon { get; set; }
    public decimal DiscountAmount { get; set; }
    public string Message { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}
