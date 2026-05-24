using System;
using System.Linq;
using System.Reflection;

var asm = Assembly.Load(new AssemblyName("ServiceStack.Server"));
Console.WriteLine($"Loaded {asm.FullName}");
var autoQueryDb = asm.GetType("ServiceStack.IAutoQueryDb");
Console.WriteLine($"IAutoQueryDb: {autoQueryDb}");
if (autoQueryDb != null)
{
    foreach (var method in autoQueryDb.GetMethods())
        Console.WriteLine(method);
}

var types = new[] { "ServiceStack.IdResponse", "ServiceStack.QueryDb`1", "ServiceStack.IGet", "ServiceStack.IQueryDb`1" };
foreach (var typeName in types)
{
    var type = asm.Assembly.GetTypes().FirstOrDefault(t => t.FullName == typeName);
    Console.WriteLine($"Type {typeName}: {type}");
    if (type != null)
    {
        foreach (var prop in type.GetProperties())
            Console.WriteLine($"  {prop.Name}: {prop.PropertyType}");
    }
}
