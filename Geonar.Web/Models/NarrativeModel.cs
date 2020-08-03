using System.Collections.Generic;
using Geonar.Web.Services;

namespace Geonar.Web.Models
{
  public class NarrativeModel : BlobEntity
  {
    public List<SceneModel> Scenes { get; set; }

    public List<DataSourceModel> DataSources { get; set; }

    public static NarrativeModel Create(string id, UserModel owner)
    {
      return new NarrativeModel
      {
        Id = id,
        Owner = owner.Email,
        Scenes = new List<SceneModel>(),
        DataSources = new List<DataSourceModel>()
      };

    }
  }

}