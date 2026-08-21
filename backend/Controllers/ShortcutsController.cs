using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TodoListAPI.Data;
using TodoListAPI.DTOs;
using TodoListAPI.Models;

namespace TodoListAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ShortcutsController : ControllerBase
    {
        private readonly AppDbContext _db;

        public ShortcutsController(AppDbContext db)
        {
            _db = db;
        }

        private int GetUserId()
        {
            var claim = User.Claims.FirstOrDefault(c => c.Type == "id");
            return claim != null ? int.Parse(claim.Value) : 0;
        }

        // GET api/Shortcuts
        [HttpGet]
        public async System.Threading.Tasks.Task<IActionResult> GetAll()
        {
            var userId = GetUserId();
            var items = await _db.Shortcuts
                .Where(s => s.UserId == userId)
                .OrderBy(s => s.CreatedAt)
                .ToListAsync();

            return Ok(items.Select(s => new ShortcutDto
            {
                Id = s.Id,
                TargetId = s.TargetId,
                TargetName = s.TargetName,
                TargetType = s.TargetType,
                CreatedAt = s.CreatedAt
            }));
        }

        // POST api/Shortcuts
        [HttpPost]
        public async System.Threading.Tasks.Task<IActionResult> Create([FromBody] CreateShortcutDto dto)
        {
            var userId = GetUserId();

            var exists = await _db.Shortcuts.AnyAsync(s =>
                s.UserId == userId && s.TargetId == dto.TargetId && s.TargetType == dto.TargetType);
            if (exists) return Conflict("Shortcut already exists.");

            var item = new Shortcut
            {
                TargetId = dto.TargetId,
                TargetName = dto.TargetName,
                TargetType = dto.TargetType,
                UserId = userId
            };

            _db.Shortcuts.Add(item);
            await _db.SaveChangesAsync();

            return CreatedAtAction(nameof(GetAll), new ShortcutDto
            {
                Id = item.Id,
                TargetId = item.TargetId,
                TargetName = item.TargetName,
                TargetType = item.TargetType,
                CreatedAt = item.CreatedAt
            });
        }

        // DELETE api/Shortcuts/{id}
        [HttpDelete("{id}")]
        public async System.Threading.Tasks.Task<IActionResult> Delete(int id)
        {
            var userId = GetUserId();
            var item = await _db.Shortcuts.FirstOrDefaultAsync(s => s.Id == id && s.UserId == userId);
            if (item == null) return NotFound();

            _db.Shortcuts.Remove(item);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
