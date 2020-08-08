using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Geonar.Web.Services;
using Geonar.Web.Models;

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

    [HttpPost("/api/narrative/{id}/datasource")]
    public async Task<IActionResult> Post(string id, [FromBody] DataSourceWithData body)
    {
      var model = await new NarrativeService().Get(id);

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

      await new DataService().Save(id, dataSource.Id, body.Data);
      await new NarrativeService().Save(model);

      return Ok(model);
    }

    [HttpDelete("api/narrative/{narrativeId}/datasource/{id}")]
    public async Task<IActionResult> Del(string narrativeId, string id)
    {
      var model = await new NarrativeService().Get(id);

      if (null == model) return NotFound();
      if (model.Owner != this.GetUserEmail()) return NotFound();

      model.DataSources = model.DataSources
        .Where(x => x.Id != id)
        .ToList();

      await new DataService().Delete(narrativeId, id);
      await new NarrativeService().Save(model);

      return Ok(model);
    }

  }
}
