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
    public class NotebooksController : ControllerBase
    {
        private readonly AppDbContext _context;

        public NotebooksController(AppDbContext context)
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
        public async Task<ActionResult<IEnumerable<NotebookDto>>> GetNotebooks()
        {
            int userId = GetUserId();
            var notebooks = await _context.Notebooks
                .Where(nb => nb.UserId == userId)
                .Select(nb => new NotebookDto
                {
                    Id = nb.Id,
                    Name = nb.Name,
                    UserId = nb.UserId,
                    CreatedAt = nb.CreatedAt,
                    UpdatedAt = nb.UpdatedAt,
                    NoteCount = nb.Notes.Count
                })
                .ToListAsync();

            return Ok(notebooks);
        }

        [HttpPost]
        public async Task<ActionResult<NotebookDto>> CreateNotebook(CreateNotebookDto dto)
        {
            int userId = GetUserId();
            var notebook = new Notebook
            {
                Name = dto.Name,
                UserId = userId,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.Notebooks.Add(notebook);
            await _context.SaveChangesAsync();

            return Ok(new NotebookDto
            {
                Id = notebook.Id,
                Name = notebook.Name,
                UserId = notebook.UserId,
                CreatedAt = notebook.CreatedAt,
                UpdatedAt = notebook.UpdatedAt,
                NoteCount = 0
            });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateNotebook(int id, CreateNotebookDto dto)
        {
            int userId = GetUserId();
            var notebook = await _context.Notebooks
                .FirstOrDefaultAsync(nb => nb.Id == id && nb.UserId == userId);

            if (notebook == null) return NotFound();

            notebook.Name = dto.Name;
            notebook.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteNotebook(int id)
        {
            int userId = GetUserId();
            var notebook = await _context.Notebooks
                .FirstOrDefaultAsync(nb => nb.Id == id && nb.UserId == userId);

            if (notebook == null) return NotFound();

            _context.Notebooks.Remove(notebook);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
