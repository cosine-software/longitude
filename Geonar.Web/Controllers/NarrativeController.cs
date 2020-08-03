using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Geonar.Web.Services;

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

      return Ok(model);
    }


  }
}
