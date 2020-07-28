using Microsoft.VisualStudio.TestTools.UnitTesting;
using Geonar.Web.Services;
using System.Threading.Tasks;
using System.Linq;
using Geonar.Web.Models;

namespace Geonar.Tests
{
  [TestClass]
  public class TestUserService
  {

    [TestMethod]
    public async Task TestCrud()
    {
      var service = new UserService();

      await service.CreateContainer();

      var user = new UserModel
      {
        Email = "test@test.com",
        Name = "Test User",
        Image = "test image"
      };

      await service.Save(user);

      Assert.IsNotNull(user);
      Assert.AreEqual("test@test.com", user.Email);
      Assert.AreEqual("Test User", user.Name);
      Assert.AreEqual("test image", user.Image);

      var user2 = await service.Get("test@test.com");

      Assert.IsNotNull(user2);
      Assert.AreEqual("test@test.com", user2.Email);
      Assert.AreEqual("Test User", user2.Name);
      Assert.AreEqual("test image", user2.Image);

      user2.Name = "Foo Bar";
    
      await service.Save(user2);

      var user3 = await service.Get("test@test.com");

      Assert.AreEqual("Foo Bar", user3.Name);
    
      await service.Delete(user3);

      var user4 = await service.Get("test@test.com");

      Assert.IsNull(user4);

    }
  }
}
