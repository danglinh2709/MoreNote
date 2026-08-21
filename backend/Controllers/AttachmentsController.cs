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
    public class AttachmentsController : ControllerBase
    {
        private const long MaxBytes = 52_428_800; // 50 MB
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _env;

        public AttachmentsController(AppDbContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }

        private int GetUserId()
        {
            var c = User.FindFirst("id") ?? User.FindFirst(ClaimTypes.NameIdentifier);
            return c != null ? int.Parse(c.Value) : 0;
        }

        private string UploadRoot => Path.Combine(_env.ContentRootPath, "uploads");

        [HttpGet]
        public async Task<ActionResult<IEnumerable<AttachmentDto>>> List()
        {
            var userId = GetUserId();
            var list = await _context.Attachments
                .Include(a => a.Note)
                .Where(a => a.UserId == userId)
                .OrderByDescending(a => a.CreatedAt)
                .Select(a => new AttachmentDto
                {
                    Id = a.Id,
                    NoteId = a.NoteId,
                    NoteTitle = a.Note != null ? a.Note.Title : null,
                    OriginalFileName = a.OriginalFileName,
                    ContentType = a.ContentType,
                    SizeBytes = a.SizeBytes,
                    CreatedAt = a.CreatedAt
                })
                .ToListAsync();

            return Ok(list);
        }

        [HttpPost]
        [RequestSizeLimit(MaxBytes)]
        public async Task<ActionResult<AttachmentDto>> Upload([FromForm] int noteId, [FromForm] IFormFile file)
        {
            var userId = GetUserId();
            if (file == null || file.Length == 0)
                return BadRequest(new { message = "File required" });

            if (file.Length > MaxBytes)
                return BadRequest(new { message = "File too large" });

            var note = await _context.Notes.FirstOrDefaultAsync(n => n.Id == noteId && n.UserId == userId);
            if (note == null) return NotFound(new { message = "Note not found" });

            Directory.CreateDirectory(Path.Combine(UploadRoot, userId.ToString()));

            var safeName = Path.GetFileName(file.FileName);
            var ext = Path.GetExtension(safeName);
            var stored = $"{Guid.NewGuid():N}{ext}";
            var relative = Path.Combine(userId.ToString(), stored).Replace('\\', '/');

            var fullPath = Path.Combine(UploadRoot, userId.ToString(), stored);
            await using (var stream = System.IO.File.Create(fullPath))
            {
                await file.CopyToAsync(stream);
            }

            var entity = new Attachment
            {
                UserId = userId,
                NoteId = noteId,
                OriginalFileName = safeName,
                ContentType = file.ContentType ?? "application/octet-stream",
                SizeBytes = file.Length,
                StorageRelativePath = relative
            };

            _context.Attachments.Add(entity);
            note.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return Ok(new AttachmentDto
            {
                Id = entity.Id,
                NoteId = entity.NoteId,
                NoteTitle = note.Title,
                OriginalFileName = entity.OriginalFileName,
                ContentType = entity.ContentType,
                SizeBytes = entity.SizeBytes,
                CreatedAt = entity.CreatedAt
            });
        }

        [HttpGet("{id:int}/file")]
        public async Task<IActionResult> Download(int id)
        {
            var userId = GetUserId();
            var att = await _context.Attachments.FirstOrDefaultAsync(a => a.Id == id && a.UserId == userId);
            if (att == null) return NotFound();

            var fullPath = Path.Combine(UploadRoot, att.StorageRelativePath.Replace('/', Path.DirectorySeparatorChar));
            if (!System.IO.File.Exists(fullPath))
                return NotFound();

            return PhysicalFile(fullPath, att.ContentType, att.OriginalFileName);
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var userId = GetUserId();
            var att = await _context.Attachments.FirstOrDefaultAsync(a => a.Id == id && a.UserId == userId);
            if (att == null) return NotFound();

            var fullPath = Path.Combine(UploadRoot, att.StorageRelativePath.Replace('/', Path.DirectorySeparatorChar));
            if (System.IO.File.Exists(fullPath))
                System.IO.File.Delete(fullPath);

            _context.Attachments.Remove(att);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
