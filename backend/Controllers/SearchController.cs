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
    [Route("api/search")]
    public class SearchController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SearchController(AppDbContext context)
        {
            _context = context;
        }

        private int GetUserId()
        {
            var c = User.FindFirst("id") ?? User.FindFirst(ClaimTypes.NameIdentifier);
            return c != null ? int.Parse(c.Value) : 0;
        }

        private static NoteDto MapNote(Note n) => new()
        {
            Id = n.Id,
            Title = n.Title,
            ContentHtml = n.ContentHtml,
            ContentText = n.ContentText,
            SummaryText = n.SummaryText,
            CreatedAt = n.CreatedAt,
            UpdatedAt = n.UpdatedAt,
            ContentVersion = n.ContentVersion,
            IsArchived = n.IsArchived,
            IsInTrash = n.IsInTrash,
            TrashedAt = n.TrashedAt,
            NotebookId = n.NotebookId,
            NotebookName = n.Notebook?.Name,
            Tags = n.NoteTags.Select(nt => new TagDto
            {
                Id = nt.TagId,
                Name = nt.Tag?.Name ?? "",
                Color = nt.Tag?.Color ?? ""
            }).ToList()
        };

        [HttpGet]
        public async Task<ActionResult<IEnumerable<NoteDto>>> Search(
            [FromQuery] string? q,
            [FromQuery] int? notebookId,
            [FromQuery] int? tagId,
            [FromQuery] bool includeTrash = false,
            [FromQuery] bool includeArchived = false)
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            var query = _context.Notes
                .Include(n => n.Notebook)
                .Include(n => n.NoteTags).ThenInclude(nt => nt.Tag)
                .Where(n => n.UserId == userId);

            if (!includeTrash)
                query = query.Where(n => !n.IsInTrash);
            if (!includeArchived)
                query = query.Where(n => !n.IsArchived);

            if (notebookId.HasValue)
                query = query.Where(n => n.NotebookId == notebookId);
            if (tagId.HasValue)
                query = query.Where(n => n.NoteTags.Any(nt => nt.TagId == tagId));

            if (!string.IsNullOrWhiteSpace(q))
                query = query.Where(n => n.Title.Contains(q) || n.ContentText.Contains(q));

            var list = await query.OrderByDescending(n => n.UpdatedAt).Take(100).ToListAsync();
            return Ok(list.Select(MapNote));
        }
    }
}
