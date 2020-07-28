using System.Collections.Generic;
using Geonar.Web.Services;

namespace Geonar.Web.Models
{
  public class UserModel : BlobEntity
  {
    public string Email
    {
      get => this.Id;
      set => this.Id = value;
    }
    public string Name { get; set; }
    public string Image { get; set; }
  }

}