using System.Data;
using ServiceStack;
using ServiceStack.DataAnnotations;
using ServiceStack.OrmLite;
using System;
using System.IO;
using System.Collections;
using System.Collections.Generic;
using System.Runtime.Serialization;
using MyProject;

namespace MyProject.Migrations;

public class Migration1003 : MigrationBase
{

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
    

    public override void Up()
    {
        Db.CreateTable<Order>();
        Db.CreateTable<Coupon>();
    }

    public override void Down()
    {
        Db.DropTable<Coupon>();
        Db.DropTable<Order>();
    }
}