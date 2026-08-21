


using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TodoListAPI.Data;
using TodoListAPI.Models;

namespace TodoListAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize] 
    public class TodoController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TodoController(AppDbContext context)
        {
            _context = context;
        }

        // Lấy userId từ token
        private int GetUserId() => int.Parse(User.FindFirst("id")?.Value ?? "0");

        // GET tất cả công việc của user đang login
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Todo>>> GetAll()
        {
            var userId = GetUserId();
            var todos = await _context.TodoItems
                                      .Where(t => t.UserId == userId)
                                      .ToListAsync();
            return Ok(todos);
        }

        // POST thêm công việc mới, tự gán UserId từ token
        [HttpPost]
        public async Task<ActionResult<Todo>> Create(Todo newItem)
        {
            var userId = GetUserId();
            newItem.UserId = userId; // tự động gán
            _context.TodoItems.Add(newItem);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetAll), new { id = newItem.Id }, newItem);
        }

        // PUT sửa công việc, chỉ sửa của chính user
        [HttpPut("{id}")]
        public async Task<ActionResult<Todo>> Update(int id, Todo updatedItem)
        {
            var userId = GetUserId();
            var todo = await _context.TodoItems
                                     .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);
            if (todo == null) return NotFound();

            todo.Title = updatedItem.Title;
            todo.IsCompleted = updatedItem.IsCompleted;
            await _context.SaveChangesAsync();
            return Ok(todo);
        }

        // DELETE công việc, chỉ xóa của chính user
        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var userId = GetUserId();
            var todo = await _context.TodoItems
                                     .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);
            if (todo == null) return NotFound();

            _context.TodoItems.Remove(todo);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // PATCH toggle công việc, chỉ toggle của chính user
        [HttpPatch("{id}/toggle")]
        public async Task<ActionResult<Todo>> ToggleCompleted(int id)
        {
            var userId = GetUserId();
            var todo = await _context.TodoItems
                                     .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);
            if (todo == null) return NotFound();

            todo.IsCompleted = !todo.IsCompleted;
            await _context.SaveChangesAsync();
            return Ok(todo);
        }
    }
}
