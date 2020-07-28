using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Geonar.Web.Models;
using Geonar.Web.Services;

namespace Geonar.Web.Controllers
{
  public class ActionBody
  {
    public string Action { get; set; }
    public string Value { get; set; }
  }


  [Authorize]
  public class UserController : Controller
  {
    [HttpGet("api/user")]
    public async Task<IActionResult> Get()
    {
      var service = new UserService();
      var model = await service.Get(this.GetUserEmail());
      return Ok(model);
    }

    [HttpPost("api/user")]
    public async Task<IActionResult> Post([FromBody] ActionBody action)
    {
      if (null == action) return BadRequest();

      var userService = new UserService();
      var narrativeService = new NarrativeService();
      var user = await userService.Get(this.GetUserEmail());

      if (null == user) throw new ApplicationException("no user");

      switch (action.Action)
      {
        case "addNarrative":
          
          var newNarrative = new NarrativeSummary {
            Created = DateTime.UtcNow,
            Id = this.NewId(),
            Name = action.Value
          };
          
          user.Narratives.Add(newNarrative);

          await narrativeService.Save(new NarrativeModel {
            Id = $"{user.Id}-{newNarrative.Id}",
            Owner = user.Id
          });

          break;
        case "removeNarrative":

          user.Narratives = user.Narratives
            .Where(x => x.Id != action.Value)
            .ToList();

          break;
        default:
          return BadRequest($"unknown action: {action.Action}");
      }

      await userService.Save(user);

      return Ok(user);

    }

  }
}
