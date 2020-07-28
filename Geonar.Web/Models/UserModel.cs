using System;
using System.Collections.Generic;
using Geonar.Web.Services;

namespace Geonar.Web.Models
{

  public class NarrativeSummary
  {
    public string Id { get; set; }
    public string Name { get; set; }
    public DateTime Created { get; set; }
  }

  public class UserModel : BlobEntity
  {
    public string Email
    {
      get => this.Id;
      set => this.Id = value;
    }
    public string Name { get; set; }
    public string Image { get; set; }

    public List<NarrativeSummary> Narratives { get; set; } = new List<NarrativeSummary>();
  }

}