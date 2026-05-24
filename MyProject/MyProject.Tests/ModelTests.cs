using NUnit.Framework;
using MyProject.ServiceModel;

namespace MyProject.Tests;

public class ModelTests
{
    [Test]
    public void Lesson_dto_has_expected_properties()
    {
        var props = typeof(Lesson).GetProperties().Select(p => p.Name).OrderBy(n => n).ToArray();
        Assert.That(props, Does.Contain("Title"));
        Assert.That(props, Does.Contain("SectionId"));
        Assert.That(props, Does.Contain("Type"));
        Assert.That(props, Does.Contain("DurationSeconds"));
    }

    [Test]
    public void Quiz_dto_has_expected_properties()
    {
        var props = typeof(Quiz).GetProperties().Select(p => p.Name).OrderBy(n => n).ToArray();
        Assert.That(props, Does.Contain("LessonId"));
        Assert.That(props, Does.Contain("PassingPercentage"));
        Assert.That(props, Does.Contain("TimeLimit"));
    }

    [Test]
    public void Review_dto_has_expected_properties()
    {
        var props = typeof(Review).GetProperties().Select(p => p.Name).OrderBy(n => n).ToArray();
        Assert.That(props, Does.Contain("Rating"));
        Assert.That(props, Does.Contain("ReviewText"));
        Assert.That(props, Does.Contain("CourseId"));
    }

    [Test]
    public void Coupon_dto_has_expected_properties()
    {
        var props = typeof(Coupon).GetProperties().Select(p => p.Name).OrderBy(n => n).ToArray();
        Assert.That(props, Does.Contain("Code"));
        Assert.That(props, Does.Contain("DiscountType"));
        Assert.That(props, Does.Contain("DiscountValue"));
        Assert.That(props, Does.Contain("ActiveFrom"));
        Assert.That(props, Does.Contain("ActiveTo"));
    }

    [Test]
    public void CreateCourse_has_required_fields()
    {
        var props = typeof(CreateCourse).GetProperties().Select(p => p.Name).OrderBy(n => n).ToArray();
        Assert.That(props, Does.Contain("Title"));
        Assert.That(props, Does.Contain("Description"));
        Assert.That(props, Does.Contain("Price"));
        Assert.That(props, Does.Contain("Category"));
    }

    [Test]
    public void CreateEnrollment_has_required_fields()
    {
        var props = typeof(CreateEnrollment).GetProperties().Select(p => p.Name).OrderBy(n => n).ToArray();
        Assert.That(props, Does.Contain("CourseId"));
    }
}
