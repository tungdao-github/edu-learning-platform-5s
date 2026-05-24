using Funq;
using ServiceStack;
using NUnit.Framework;
using MyProject.ServiceInterface;
using MyProject.ServiceModel;

namespace MyProject.Tests;

public class IntegrationTest
{
    const string BaseUri = "http://localhost:2000/";
    private readonly ServiceStackHost appHost;

    class TestAppHost : AppSelfHostBase
    {
        public TestAppHost() : base(nameof(IntegrationTest), typeof(MyServices).Assembly) { }

        public override void Configure(Container container) { }
    }

    public IntegrationTest()
    {
        MyProject.AppHost.RegisterKey();
        appHost = new TestAppHost()
            .Init()
            .Start(BaseUri);
    }

    [OneTimeTearDown]
    public void OneTimeTearDown() => appHost.Dispose();

    public IServiceClient CreateClient() => new JsonServiceClient(BaseUri);

    [Test]
    public void Can_call_Hello_Service()
    {
        var client = CreateClient();
        var response = client.Get(new Hello { Name = "World" });
        Assert.That(response.Result, Is.EqualTo("Hello, World!"));
    }
}
