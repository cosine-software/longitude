using System.Collections.Generic;
using Geonar.Web.Services;

namespace Geonar.Web.Models
{
  public class NarrativeModel : BlobEntity
  {
    public List<SceneModel> Scenes { get; set; }
  }

}