using Microsoft.VisualStudio.TestTools.UnitTesting;
using Geonar.Web.Controllers;
using System.Threading.Tasks;

namespace Geonar.Tests
{
  [TestClass]
  public class TestControllerExtensions
  {

    [TestMethod]
    public void TestNewId()
    {
      var id = ExtensionMethods.NewId(null);

      Assert.IsNotNull(id);
      Assert.AreEqual(22, id.Length);

      var nextId = ExtensionMethods.NewId(null);

      Assert.AreNotEqual(id, nextId);
    }
  }
}
