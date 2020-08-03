namespace Geonar.Web.Models
{
  public enum DataSourceType
  {
    GeoJSON
  }

  public class DataSourceModel
  {
    public string Name { get; set; }

    public DataSourceType Type { get; set; }

  }

}