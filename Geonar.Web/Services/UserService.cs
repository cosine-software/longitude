using Geonar.Web.Models;

namespace Geonar.Web.Services
{
  public class UserService : BaseBlobService<UserModel>
  {
    public UserService() : base("user")
    { }

  }
}
