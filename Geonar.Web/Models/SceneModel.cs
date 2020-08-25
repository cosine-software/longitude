using System;
using System.Collections.Generic;

namespace Geonar.Web.Models
{

  public enum SceneType
  {
    Title,
    Map
  }

  public enum ActionType
  {
    Add,
    Remove
  }

  public class MapAction
  {
    public ActionType Type { get; set; }
    public string DataSource { get; set; }
  }

  public class KeyValue
  {
    public string Key { get; set; }
    public string Value { get; set; }
  }

  public class SceneModel
  {
    public string Id { get; set; }
    public string Content { get; set; }
    public SceneType Type { get; set; }
    public List<MapAction> Actions { get; set; }
    public DateTime Created { get; set; }
    public string Title { get; set; }
    public List<KeyValue> Metadata { get; set; }
  }

}