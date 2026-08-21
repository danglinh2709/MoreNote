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
    [Route("api/[controller]")]
    public class TagsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TagsController(AppDbContext context)
        {
            _context = context;
        }

        private int GetUserId()
        {
            var userIdClaim = User.FindFirst("id");
            if (userIdClaim == null) return 0;
            return int.Parse(userIdClaim.Value);
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<TagDto>>> GetTags()
        {
            int userId = GetUserId();
            var tags = await _context.Tags
                .Where(t => t.UserId == userId)
                .Select(t => new TagDto
                {
                    Id = t.Id,
                    Name = t.Name,
                    Color = t.Color
                })
                .ToListAsync();

            return Ok(tags);
        }

        [HttpPost]
        public async Task<ActionResult<TagDto>> CreateTag(CreateTagDto dto)
        {
            int userId = GetUserId();
            var tag = new Tag
            {
                Name = dto.Name,
                Color = dto.Color,
                UserId = userId
            };

            _context.Tags.Add(tag);
            await _context.SaveChangesAsync();

            return Ok(new TagDto
            {
                Id = tag.Id,
                Name = tag.Name,
                Color = tag.Color
            });
        }

        [HttpPut("{id:int}")]
        public async Task<ActionResult<TagDto>> UpdateTag(int id, UpdateTagDto dto)
        {
            int userId = GetUserId();
            var tag = await _context.Tags.FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);
            if (tag == null) return NotFound();

            if (!string.IsNullOrWhiteSpace(dto.Name))
                tag.Name = dto.Name.Trim();
            tag.Color = dto.Color;

            await _context.SaveChangesAsync();

            return Ok(new TagDto { Id = tag.Id, Name = tag.Name, Color = tag.Color });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTag(int id)
        {
            int userId = GetUserId();
            var tag = await _context.Tags
                .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);

            if (tag == null) return NotFound();

            _context.Tags.Remove(tag);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
