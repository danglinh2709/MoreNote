using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.Text.RegularExpressions;
using TodoListAPI.Data;
using TodoListAPI.DTOs;
using TodoListAPI.Models;

namespace TodoListAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class NotesController : ControllerBase
    {
        private const int MaxVersionsPerNote = 40;
        private readonly AppDbContext _context;

        public NotesController(AppDbContext context)
        {
            _context = context;
        }

        private int GetUserId()
        {
            var c = User.FindFirst("id") ?? User.FindFirst(ClaimTypes.NameIdentifier);
            return c != null ? int.Parse(c.Value) : 0;
        }

        private static string DeriveTitle(string? title, string? contentText, string? contentHtml)
        {
            var t = title?.Trim();
            if (!string.IsNullOrEmpty(t)) return t;
            var plain = contentText?.Trim();
            if (!string.IsNullOrEmpty(plain))
                return plain.Length <= 30 ? plain : plain[..30] + "…";
            var stripped = Regex.Replace(contentHtml ?? "", "<.*?>", " ");
            stripped = Regex.Replace(stripped, @"\s+", " ").Trim();
            if (string.IsNullOrEmpty(stripped)) return "Untitled";
            return stripped.Length <= 30 ? stripped : stripped[..30] + "…";
        }

        private static string? DeriveSummary(string? contentText, string? contentHtml)
        {
            var plain = contentText?.Trim();
            if (string.IsNullOrEmpty(plain))
                plain = Regex.Replace(contentHtml ?? "", "<.*?>", " ");
            plain = Regex.Replace(plain ?? "", @"\s+", " ").Trim();
            if (string.IsNullOrEmpty(plain)) return null;
            return plain.Length <= 200 ? plain : plain[..200] + "…";
        }

        private static NoteDto MapDto(Note n) => new()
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

        private IQueryable<Note> BaseQuery(int userId) =>
            _context.Notes
                .Include(n => n.Notebook)
                .Include(n => n.NoteTags).ThenInclude(nt => nt.Tag)
                .Where(n => n.UserId == userId);

        /// <param name="view">active (default), trash, archived, all</param>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<NoteDto>>> GetNotes(
            [FromQuery] int? notebookId,
            [FromQuery] int? tagId,
            [FromQuery] string? search,
            [FromQuery] string? view)
        {
            int userId = GetUserId();
            var query = BaseQuery(userId);

            var v = (view ?? "active").ToLowerInvariant();
            query = v switch
            {
                "trash" => query.Where(n => n.IsInTrash),
                "archived" => query.Where(n => n.IsArchived && !n.IsInTrash),
                "all" => query,
                _ => query.Where(n => !n.IsInTrash && !n.IsArchived)
            };

            if (notebookId.HasValue)
                query = query.Where(n => n.NotebookId == notebookId);

            if (tagId.HasValue)
                query = query.Where(n => n.NoteTags.Any(nt => nt.TagId == tagId));

            if (!string.IsNullOrWhiteSpace(search))
                query = query.Where(n => n.Title.Contains(search) || n.ContentText.Contains(search));

            var notes = await query
                .OrderByDescending(n => n.UpdatedAt)
                .ToListAsync();

            return Ok(notes.Select(MapDto));
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<NoteDto>> GetNote(int id)
        {
            int userId = GetUserId();
            var note = await BaseQuery(userId).FirstOrDefaultAsync(n => n.Id == id);
            if (note == null) return NotFound();
            return Ok(MapDto(note));
        }

        [HttpGet("{id:int}/versions")]
        public async Task<ActionResult<IEnumerable<NoteVersionDto>>> GetNoteVersions(int id)
        {
            int userId = GetUserId();
            var exists = await _context.Notes.AnyAsync(n => n.Id == id && n.UserId == userId);
            if (!exists) return NotFound();

            var list = await _context.NoteVersions
                .Where(v => v.NoteId == id)
                .OrderByDescending(v => v.VersionNumber)
                .Take(30)
                .Select(v => new NoteVersionDto
                {
                    Id = v.Id,
                    VersionNumber = v.VersionNumber,
                    Title = v.Title,
                    CreatedAt = v.CreatedAt
                })
                .ToListAsync();

            return Ok(list);
        }

        [HttpPost]
        public async Task<ActionResult<NoteDto>> CreateNote(CreateNoteDto dto)
        {
            int userId = GetUserId();
            var title = DeriveTitle(dto.Title, dto.ContentText, dto.ContentHtml);
            var summary = DeriveSummary(dto.ContentText, dto.ContentHtml);

            var note = new Note
            {
                Title = title,
                ContentHtml = dto.ContentHtml ?? "",
                ContentText = dto.ContentText ?? "",
                SummaryText = summary,
                NotebookId = dto.NotebookId,
                UserId = userId,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
                ContentVersion = 1,
                IsArchived = false,
                IsInTrash = false
            };

            _context.Notes.Add(note);
            await _context.SaveChangesAsync();

            if (dto.TagIds != null && dto.TagIds.Count > 0)
            {
                foreach (var tagId in dto.TagIds.Distinct())
                    _context.NoteTags.Add(new NoteTag { NoteId = note.Id, TagId = tagId });
                await _context.SaveChangesAsync();
            }

            var created = await BaseQuery(userId).FirstAsync(n => n.Id == note.Id);
            return CreatedAtAction(nameof(GetNote), new { id = note.Id }, MapDto(created));
        }

        [HttpPut("{id:int}")]
        public async Task<ActionResult<NoteDto>> UpdateNote(int id, UpdateNoteDto dto)
        {
            int userId = GetUserId();
            var note = await _context.Notes
                .Include(n => n.NoteTags)
                .FirstOrDefaultAsync(n => n.Id == id && n.UserId == userId);

            if (note == null) return NotFound();
            if (note.IsInTrash) return BadRequest(new { message = "Note is in trash; restore before editing." });

            if (dto.ExpectedContentVersion.HasValue && dto.ExpectedContentVersion.Value != note.ContentVersion)
            {
                var fresh = await BaseQuery(userId).AsNoTracking().FirstOrDefaultAsync(n => n.Id == id);
                return Conflict(new
                {
                    message = "Version conflict",
                    serverNote = fresh != null ? MapDto(fresh) : null
                });
            }

            if (dto.Title != null || dto.ContentHtml != null || dto.ContentText != null)
            {
                _context.NoteVersions.Add(new NoteVersion
                {
                    NoteId = note.Id,
                    VersionNumber = note.ContentVersion,
                    Title = note.Title,
                    ContentHtml = note.ContentHtml,
                    ContentText = note.ContentText,
                    CreatedAt = DateTime.UtcNow
                });
            }

            if (dto.Title != null)
                note.Title = DeriveTitle(dto.Title, dto.ContentText ?? note.ContentText, dto.ContentHtml ?? note.ContentHtml);
            if (dto.ContentHtml != null) note.ContentHtml = dto.ContentHtml;
            if (dto.ContentText != null) note.ContentText = dto.ContentText;
            if (dto.NotebookId.HasValue) note.NotebookId = dto.NotebookId;

            note.Title = DeriveTitle(note.Title, note.ContentText, note.ContentHtml);
            note.SummaryText = DeriveSummary(note.ContentText, note.ContentHtml);
            note.UpdatedAt = DateTime.UtcNow;
            note.ContentVersion++;

            if (dto.TagIds != null)
            {
                _context.NoteTags.RemoveRange(note.NoteTags);
                foreach (var tagId in dto.TagIds.Distinct())
                    _context.NoteTags.Add(new NoteTag { NoteId = note.Id, TagId = tagId });
            }

            await _context.SaveChangesAsync();

            var excessVersions = await _context.NoteVersions
                .Where(v => v.NoteId == id)
                .OrderBy(v => v.CreatedAt)
                .Skip(MaxVersionsPerNote)
                .ToListAsync();
            if (excessVersions.Count > 0)
            {
                _context.NoteVersions.RemoveRange(excessVersions);
                await _context.SaveChangesAsync();
            }

            var updated = await BaseQuery(userId).FirstAsync(n => n.Id == id);
            return Ok(MapDto(updated));
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> MoveToTrash(int id)
        {
            int userId = GetUserId();
            var note = await _context.Notes.FirstOrDefaultAsync(n => n.Id == id && n.UserId == userId);
            if (note == null) return NotFound();
            note.IsInTrash = true;
            note.TrashedAt = DateTime.UtcNow;
            note.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpPost("{id:int}/restore")]
        public async Task<IActionResult> Restore(int id)
        {
            int userId = GetUserId();
            var note = await _context.Notes.FirstOrDefaultAsync(n => n.Id == id && n.UserId == userId);
            if (note == null) return NotFound();
            note.IsInTrash = false;
            note.TrashedAt = null;
            note.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id:int}/permanent")]
        public async Task<IActionResult> PermanentDelete(int id)
        {
            int userId = GetUserId();
            var note = await _context.Notes.FirstOrDefaultAsync(n => n.Id == id && n.UserId == userId);
            if (note == null) return NotFound();
            if (!note.IsInTrash) return BadRequest(new { message = "Move to trash before permanent delete." });

            _context.Notes.Remove(note);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpPost("{id:int}/archive")]
        public async Task<IActionResult> Archive(int id)
        {
            int userId = GetUserId();
            var note = await _context.Notes.FirstOrDefaultAsync(n => n.Id == id && n.UserId == userId);
            if (note == null) return NotFound();
            if (note.IsInTrash) return BadRequest(new { message = "Cannot archive a trashed note." });
            note.IsArchived = true;
            note.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpPost("{id:int}/unarchive")]
        public async Task<IActionResult> Unarchive(int id)
        {
            int userId = GetUserId();
            var note = await _context.Notes.FirstOrDefaultAsync(n => n.Id == id && n.UserId == userId);
            if (note == null) return NotFound();
            note.IsArchived = false;
            note.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
