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
    public class TasksController : ControllerBase
    {
        private readonly AppDbContext _db;

        public TasksController(AppDbContext db)
        {
            _db = db;
        }

        private int GetUserId()
        {
            var claim = User.Claims.FirstOrDefault(c => c.Type == "id");
            return claim != null ? int.Parse(claim.Value) : 0;
        }

        private static TaskDto MapToDto(TaskItem t) => new TaskDto
        {
            Id = t.Id,
            Title = t.Title,
            Description = t.Description,
            DueDate = t.DueDate,
            Reminder = t.Reminder,
            Priority = t.Priority,
            IsCompleted = t.IsCompleted,
            IsFlagged = t.IsFlagged,
            NoteId = t.NoteId,
            NoteTitle = t.Note?.Title,
            CreatedAt = t.CreatedAt,
            UpdatedAt = t.UpdatedAt
        };

        // GET api/Tasks
        [HttpGet]
        public async System.Threading.Tasks.Task<IActionResult> GetAll(
            [FromQuery] int? noteId,
            [FromQuery] bool? isCompleted,
            [FromQuery] string? priority,
            [FromQuery] string? search)
        {
            var userId = GetUserId();
            var q = _db.Tasks.Include(t => t.Note).Where(t => t.UserId == userId);

            if (noteId.HasValue) q = q.Where(t => t.NoteId == noteId);
            if (isCompleted.HasValue) q = q.Where(t => t.IsCompleted == isCompleted);
            if (!string.IsNullOrEmpty(priority) && Enum.TryParse<TaskPriority>(priority, out var p))
                q = q.Where(t => t.Priority == p);
            if (!string.IsNullOrWhiteSpace(search))
            {
                var s = search.Trim();
                q = q.Where(t =>
                    t.Title.Contains(s) ||
                    (t.Description != null && t.Description.Contains(s)) ||
                    (t.Note != null && t.Note.Title.Contains(s)));
            }

            var items = await q.OrderBy(t => t.IsCompleted).ThenBy(t => t.DueDate).ToListAsync();
            return Ok(items.Select(MapToDto));
        }

        // POST api/Tasks
        [HttpPost]
        public async System.Threading.Tasks.Task<IActionResult> Create([FromBody] CreateTaskDto dto)
        {
            var userId = GetUserId();
            var item = new TaskItem
            {
                Title = dto.Title,
                Description = dto.Description,
                DueDate = dto.DueDate,
                Reminder = dto.Reminder,
                Priority = dto.Priority,
                IsFlagged = dto.IsFlagged,
                NoteId = dto.NoteId,
                UserId = userId
            };

            _db.Tasks.Add(item);
            await _db.SaveChangesAsync();
            await _db.Entry(item).Reference(x => x.Note).LoadAsync();

            return CreatedAtAction(nameof(GetAll), MapToDto(item));
        }

        // PUT api/Tasks/{id}
        [HttpPut("{id}")]
        public async System.Threading.Tasks.Task<IActionResult> Update(int id, [FromBody] UpdateTaskDto dto)
        {
            var userId = GetUserId();
            var item = await _db.Tasks.FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);
            if (item == null) return NotFound();

            item.Title = dto.Title;
            item.Description = dto.Description;
            item.DueDate = dto.DueDate;
            item.Reminder = dto.Reminder;
            item.Priority = dto.Priority;
            item.IsCompleted = dto.IsCompleted;
            item.IsFlagged = dto.IsFlagged;
            item.NoteId = dto.NoteId;
            item.UpdatedAt = DateTime.UtcNow;

            await _db.SaveChangesAsync();
            return Ok(new { id = item.Id, isCompleted = item.IsCompleted, updatedAt = item.UpdatedAt });
        }

        // PATCH api/Tasks/{id}/complete
        [HttpPatch("{id}/complete")]
        public async System.Threading.Tasks.Task<IActionResult> ToggleComplete(int id)
        {
            var userId = GetUserId();
            var item = await _db.Tasks.FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);
            if (item == null) return NotFound();

            item.IsCompleted = !item.IsCompleted;
            item.UpdatedAt = DateTime.UtcNow;
            await _db.SaveChangesAsync();

            return Ok(new { id = item.Id, isCompleted = item.IsCompleted });
        }

        // DELETE api/Tasks/{id}
        [HttpDelete("{id}")]
        public async System.Threading.Tasks.Task<IActionResult> Delete(int id)
        {
            var userId = GetUserId();
            var item = await _db.Tasks.FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);
            if (item == null) return NotFound();

            _db.Tasks.Remove(item);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
