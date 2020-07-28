using System;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;
using Google.Apis.Auth;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using Geonar.Web.Models;
using Geonar.Web.Services;

namespace Geonar.Web.Controllers
{
  public class HomeController : Controller
  {

    [HttpPost("/api/auth/{jwt}")]
    public async Task<IActionResult> Authorise(string jwt)
    {
      var tokenContent = await GoogleJsonWebSignature.ValidateAsync(jwt);
      if (null == tokenContent) return Unauthorized();


      var userService = new UserService();
      var user = await userService.Get(tokenContent.Email);
      if (null == user)
      {
        user = new UserModel
        {
          Name = tokenContent.Name,
          Email = tokenContent.Email,
          Image = tokenContent.Picture,
        };
        await userService.Save(user);
      }
      else
      {
        var updated = false;
        if (tokenContent.Name != user.Name)
        {
          user.Name = tokenContent.Name;
          updated = true;
        }
        if (tokenContent.Picture != user.Image)
        {
          user.Image = tokenContent.Picture;
          updated = true;
        }

        if (updated)
        {
          // refresh user if required
          await userService.Save(user);
        }
      }

      return Json(new { token = GenerateToken(user) });
    }


    // Generate a bearer token
    // TODO: store the secret correctly
    string GenerateToken(UserModel user)
    {
      var jwtSecret = "3ebc329d-0996-4d5f-a123-1c4b33742f42-52dcd5e2-08a4-4395-a5b3-82e9ef1ab556";
      var tokenHandler = new JwtSecurityTokenHandler();
      var key = Encoding.Default.GetBytes(jwtSecret);

      var tokenDescriptor = new SecurityTokenDescriptor
      {
        Subject = new ClaimsIdentity(new Claim[]
        {
          new Claim("email", user.Email),
          new Claim("name", user.Name),
          new Claim("image", user.Image)
        }),
        Expires = DateTime.UtcNow.AddDays(365),
        SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
      };
      var token = tokenHandler.CreateToken(tokenDescriptor);
      return tokenHandler.WriteToken(token);
    }


  }
}
