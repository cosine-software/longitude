using System;

namespace Geonar.Web.Models
{
  public enum DataSourceType
  {
    GeoJSON
  }

  public enum FeatureType
  {
    Point,
    LineString,
    Polygon,
    MultiPoint,
    MultiLineString,
    MultiPolygon
  }

  public class FeatureCount
  {
    public FeatureType Type { get; set; }
    public int Count { get; set; }
  }

  public class DataSourceModel
  {
    public string Id { get; set; }
    public string Name { get; set; }
    public FeatureCount[] FeatureCounts { get; set; }
    public DataSourceType Type { get; set; }
    public DateTime Created { get; set; }
    public string Url { get; set; }
  }

  public class DataSourceWithData : DataSourceModel
  {
    public string Data { get; set; }
  }

}