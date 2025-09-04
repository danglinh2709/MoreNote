using Microsoft.AspNetCore.Mvc;
using TodoListAPI.Data;
using TodoListAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace TodoListAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NotesController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Constructor: không có kiểu trả về
        public NotesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetNotes()
        {
            var notes = await _context.Notes.ToListAsync();
            return Ok(notes);
        }

        [HttpPost]
        public async Task<IActionResult> AddNotes(Note note)
        {
            _context.Notes.Add(note);
            await _context.SaveChangesAsync();
            return Ok(note);
        }
    }
}
