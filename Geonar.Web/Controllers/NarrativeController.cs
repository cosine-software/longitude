using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Geonar.Web.Services;
using Geonar.Web.Models;
using System.Collections.Generic;

namespace Geonar.Web.Controllers
{

  [Authorize]
  public class NarrativeController : Controller
  {
    [HttpGet("api/narrative/{id}")]
    public async Task<IActionResult> Get(string id)
    {
      var model = await new NarrativeService().Get(id);

      if (null == model) return NotFound();
      if (model.Owner != this.GetUserEmail()) return NotFound();

      var dataService = new DataService();
      foreach (var dataSource in model.DataSources)
      {
        dataSource.Url = dataService.GetUrl(model.Id, dataSource.Id);
      }

      return Ok(model);
    }

    public class AddDataSource
    {
      public FeatureCount[] FeatureCounts { get; set; }
      public string Name { get; set; }
      public DataSourceType Type { get; set; }
      public string Data { get; set; }
    }


    [HttpPost("/api/narrative/{narrativeId}/datasource")]
    public async Task<IActionResult> PostDataSource(string narrativeId, [FromBody] AddDataSource body)
    {
      if (null == body) return BadRequest("body is null");

      var model = await new NarrativeService().Get(narrativeId);

      if (null == model) return NotFound();
      if (model.Owner != this.GetUserEmail()) return NotFound();

      var dataSource = new DataSourceModel
      {
        FeatureCounts = body.FeatureCounts,
        Id = this.NewId(),
        Name = body.Name,
        Type = body.Type,
        Created = DateTime.UtcNow
      };
      model.DataSources.Add(dataSource);

      await new DataService().Save(narrativeId, dataSource.Id, body.Data);
      await new NarrativeService().Save(model);

      return Ok(model);
    }

    [HttpDelete("api/narrative/{narrativeId}/datasource/{id}")]
    public async Task<IActionResult> DeleteDataSource(string narrativeId, string id)
    {
      var model = await new NarrativeService().Get(narrativeId);

      if (null == model) return NotFound();
      if (model.Owner != this.GetUserEmail()) return NotFound();

      model.DataSources = model.DataSources
        .Where(x => x.Id != id)
        .ToList();

      await new DataService().Delete(narrativeId, id);
      await new NarrativeService().Save(model);

      return Ok(model);
    }

    public class AddScene
    {
      public SceneType Type { get; set; }
    }

    [HttpPost("/api/narrative/{narrativeId}/scene")]
    public async Task<IActionResult> PostScene(string narrativeId, [FromBody] AddScene body)
    {
      if (null == body) return BadRequest("body is null");

      var model = await new NarrativeService().Get(narrativeId);

      if (null == model) return NotFound();
      if (model.Owner != this.GetUserEmail()) return NotFound();

      var scene = new SceneModel
      {
        Id = this.NewId(),
        Type = body.Type,
        Created = DateTime.UtcNow,
        Actions = new List<MapAction>(),
        Title = "New Scene",
        Content = ""
      };
      model.Scenes.Add(scene);

      await new NarrativeService().Save(model);

      return Ok(model);
    }

    [HttpPut("/api/narrative/{narrativeId}/scene")]
    public async Task<IActionResult> PutScene(string narrativeId, [FromBody] SceneModel body)
    {
      if (null == body) return BadRequest("body is null");

      var model = await new NarrativeService().Get(narrativeId);

      if (null == model) return NotFound();
      if (model.Owner != this.GetUserEmail()) return NotFound();

      var index = model.Scenes.FindIndex(x => x.Id == body.Id);
      if (index < 0) return NotFound();

      model.Scenes[index] = body;

      await new NarrativeService().Save(model);

      return Ok(model);
    }


    [HttpDelete("api/narrative/{narrativeId}/scene/{id}")]
    public async Task<IActionResult> DeleteScene(string narrativeId, string id)
    {
      var model = await new NarrativeService().Get(narrativeId);

      if (null == model) return NotFound();
      if (model.Owner != this.GetUserEmail()) return NotFound();

      model.Scenes = model.Scenes
        .Where(x => x.Id != id)
        .ToList();

      await new NarrativeService().Save(model);

      return Ok(model);
    }

  }
}
