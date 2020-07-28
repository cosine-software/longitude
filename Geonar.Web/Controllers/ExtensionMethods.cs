using System;
using System.Linq;
using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;

namespace Geonar.Web.Controllers
{
  public static class ExtensionMethods
  {
    public static string GetUserEmail(this ControllerBase controller)
    {
      var idClaim = controller.User.Claims.FirstOrDefault(x => x.Type == ClaimTypes.Email);
      if (null == idClaim) throw new NullReferenceException($"No email claim\nAvailable claims include: {string.Join(',', controller.User.Claims.Select(x => x.Type))}");
      return idClaim.Value;
    }

    public static string NewId(this ControllerBase controller)
    {
      return Convert
        .ToBase64String(Guid.NewGuid().ToByteArray())
        .Replace("==", "")
        .Replace("/", "_")
        .Replace("+", "_");
    }

  }
}
