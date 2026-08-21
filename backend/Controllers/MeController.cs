using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using TodoListAPI.Data;
using TodoListAPI.DTOs;
using TodoListAPI.Models;

namespace TodoListAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/me")]
    public class MeController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MeController(AppDbContext context)
        {
            _context = context;
        }

        private int GetUserId()
        {
            var c = User.FindFirst("id") ?? User.FindFirst(ClaimTypes.NameIdentifier);
            return c != null ? int.Parse(c.Value) : 0;
        }

        [HttpGet]
        public async Task<ActionResult<MeResponseDto>> GetMe()
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            var user = await _context.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Id == userId);
            if (user == null) return NotFound();

            var settings = await _context.UserSettings.FirstOrDefaultAsync(s => s.UserId == userId);
            if (settings == null)
            {
                settings = new UserSettings { UserId = userId };
                _context.UserSettings.Add(settings);
                await _context.SaveChangesAsync();
            }

            return Ok(new MeResponseDto
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email,
                Plan = "free",
                DefaultNotebookId = settings.DefaultNotebookId,
                Theme = settings.Theme
            });
        }
    }
}
