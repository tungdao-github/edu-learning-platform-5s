using NUnit.Framework;
using ServiceStack;
using ServiceStack.Testing;
using MyProject.ServiceInterface;
using MyProject.ServiceModel;

namespace MyProject.Tests;

public class UnitTest
{
    private readonly ServiceStackHost appHost;

    public UnitTest()
    {
        MyProject.AppHost.RegisterKey();
        appHost = new BasicAppHost(typeof(MyServices).Assembly).Init();
        appHost.Container.AddTransient<MyServices>();
    }

    [OneTimeTearDown]
    public void OneTimeTearDown() => appHost.Dispose();

    [Test]
    public void Can_call_MyServices()
    {
        var service = appHost.Container.Resolve<MyServices>();
        var response = (HelloResponse)service.Any(new Hello { Name = "World" });
        Assert.That(response.Result, Is.EqualTo("Hello, World!"));
    }

    [Test]
    public void WeatherForecast_returns_5_days()
    {
        var service = appHost.Container.Resolve<MyServices>();
        var response = (Forecast[])service.Any(new GetWeatherForecast { Date = null });
        Assert.That(response.Length, Is.EqualTo(5));
    }
}
