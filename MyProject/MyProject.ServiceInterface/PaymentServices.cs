using ServiceStack;
using ServiceStack.Data;
using MyProject.ServiceModel;
using ServiceStack.OrmLite;

namespace MyProject.ServiceInterface;

public class PaymentServices : Service
{
    public IAutoQueryDb AutoQuery { get; set; }
    public IDbConnectionFactory DbFactory { get; set; }

    public object Any(QueryPayments request)
    {
        using var db = AutoQuery.GetDb(request, base.Request);
        var q = AutoQuery.CreateQuery(request, base.Request, db);
        return AutoQuery.Execute(request, q, base.Request, db);
    }

    public object Any(GetPayment request)
    {
        using var db = DbFactory.Open();
        var payment = db.SingleById<Payment>(request.Id);
        return new GetPaymentResponse { Result = payment };
    }

    public object Any(CreatePayment request)
    {
        using var db = DbFactory.Open();
        var p = request.ConvertTo<Payment>();
        p.CreatedDate = DateTime.UtcNow;
        p.Status = "Pending";
        var id = db.Insert(p, selectIdentity: true);
        return new CreatePaymentResponse { PaymentId = (int)id, PaymentUrl = $"/payments/checkout/{id}", TransactionId = Guid.NewGuid().ToString() };
    }

    public void Any(PaymentCallback request)
    {
        using var db = DbFactory.Open();
        var payment = db.Single<Payment>(p => p.TransactionId == request.TransactionId);
        if (payment == null) return;
        payment.Status = request.Status;
        if (request.Status == "Success") payment.PaidDate = DateTime.UtcNow;
        db.Update(payment);
    }

    public object Any(QueryCoupons request)
    {
        using var db = AutoQuery.GetDb(request, base.Request);
        var q = AutoQuery.CreateQuery(request, base.Request, db);
        return AutoQuery.Execute(request, q, base.Request, db);
    }

    public object Any(CreateCoupon request)
    {
        using var db = DbFactory.Open();
        var c = request.ConvertTo<Coupon>();
        var id = db.Insert(c, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public object Any(ValidateCoupon request)
    {
        using var db = DbFactory.Open();
        var coupon = db.Single<Coupon>(c => c.Code == request.Code && c.IsActive);
        var res = new ValidateCouponResponse();
        if (coupon == null) { res.IsValid = false; res.Message = "Invalid or expired coupon"; return res; }
        decimal discount = coupon.DiscountType == DiscountType.FixedAmount
            ? coupon.DiscountValue
            : Math.Round(request.CartTotal * (coupon.DiscountValue / 100m), 2);
        res.IsValid = true; res.Coupon = coupon; res.DiscountAmount = Math.Min(discount, request.CartTotal);
        return res;
    }

    public object Any(UpdateCoupon request)
    {
        using var db = DbFactory.Open();
        var c = request.ConvertTo<Coupon>();
        db.Update(c);
        return new IdResponse { Id = c.Id.ToString() };
    }

    public object Any(DeleteCoupon request)
    {
        using var db = DbFactory.Open();
        db.DeleteById<Coupon>(request.Id);
        return new IdResponse { Id = request.Id.ToString() };
    }
}
