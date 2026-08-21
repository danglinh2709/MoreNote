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
    [Route("api/Templates")]
    public class NoteTemplatesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public NoteTemplatesController(AppDbContext context)
        {
            _context = context;
        }

        private int GetUserId()
        {
            var c = User.FindFirst("id") ?? User.FindFirst(ClaimTypes.NameIdentifier);
            return c != null ? int.Parse(c.Value) : 0;
        }

        private static NoteTemplateDto Map(NoteTemplate t) => new()
        {
            Id = t.Id,
            Title = t.Title,
            ContentHtml = t.ContentHtml,
            ContentText = t.ContentText,
            CreatedAt = t.CreatedAt,
            UpdatedAt = t.UpdatedAt
        };

        [HttpGet]
        public async Task<ActionResult<IEnumerable<NoteTemplateDto>>> List()
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            var list = await _context.NoteTemplates
                .Where(t => t.UserId == userId)
                .OrderByDescending(t => t.UpdatedAt)
                .ToListAsync();

            return Ok(list.Select(Map));
        }

        [HttpPost]
        public async Task<ActionResult<NoteTemplateDto>> Create([FromBody] CreateNoteTemplateDto dto)
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();
            if (string.IsNullOrWhiteSpace(dto.Title)) return BadRequest();

            var t = new NoteTemplate
            {
                UserId = userId,
                Title = dto.Title.Trim(),
                ContentHtml = dto.ContentHtml ?? "",
                ContentText = dto.ContentText ?? ""
            };

            _context.NoteTemplates.Add(t);
            await _context.SaveChangesAsync();
            return Ok(Map(t));
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateNoteTemplateDto dto)
        {
            var userId = GetUserId();
            var t = await _context.NoteTemplates.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
            if (t == null) return NotFound();

            t.Title = dto.Title.Trim();
            t.ContentHtml = dto.ContentHtml ?? "";
            t.ContentText = dto.ContentText ?? "";
            t.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var userId = GetUserId();
            var t = await _context.NoteTemplates.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
            if (t == null) return NotFound();
            _context.NoteTemplates.Remove(t);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
