using NUnit.Framework;
using MyProject.ServiceModel;
using ServiceStack;

namespace MyProject.Tests;

public class DtoTests
{
    [Test]
    public void Hello_has_route_attribute()
    {
        var attr = typeof(Hello).GetCustomAttributes(typeof(RouteAttribute), false);
        Assert.That(attr, Has.Length.EqualTo(1));
        Assert.That(((RouteAttribute)attr[0]).Path, Is.EqualTo("/hello/{Name}"));
    }

    [Test]
    public void Hello_has_Name_property()
    {
        var prop = typeof(Hello).GetProperty(nameof(Hello.Name));
        Assert.That(prop, Is.Not.Null);
    }

    [Test]
    public void Course_dto_has_expected_properties()
    {
        var props = typeof(Course).GetProperties().Select(p => p.Name).OrderBy(n => n).ToArray();
        Assert.That(props, Does.Contain("Title"));
        Assert.That(props, Does.Contain("Description"));
        Assert.That(props, Does.Contain("Price"));
        Assert.That(props, Does.Contain("Category"));
        Assert.That(props, Does.Contain("Level"));
        Assert.That(props, Does.Contain("Status"));
    }

    [Test]
    public void Enrollment_dto_has_expected_properties()
    {
        var props = typeof(Enrollment).GetProperties().Select(p => p.Name).OrderBy(n => n).ToArray();
        Assert.That(props, Does.Contain("StudentId"));
        Assert.That(props, Does.Contain("CourseId"));
        Assert.That(props, Does.Contain("ProgressPercent"));
        Assert.That(props, Does.Contain("CompletedDate"));
    }

    [Test]
    public void Payment_dto_has_expected_properties()
    {
        var props = typeof(Payment).GetProperties().Select(p => p.Name).OrderBy(n => n).ToArray();
        Assert.That(props, Does.Contain("Amount"));
        Assert.That(props, Does.Contain("PaymentMethod"));
        Assert.That(props, Does.Contain("Status"));
    }

    [Test]
    public void Course_is_AuditBase_subclass()
    {
        Assert.That(typeof(Course).IsSubclassOf(typeof(AuditBase)));
    }

    [Test]
    public void Enrollment_is_AuditBase_subclass()
    {
        Assert.That(typeof(Enrollment).IsSubclassOf(typeof(AuditBase)));
    }
}
