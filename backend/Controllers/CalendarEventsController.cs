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
    [Route("api/calendar/events")]
    public class CalendarEventsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CalendarEventsController(AppDbContext context)
        {
            _context = context;
        }

        private int GetUserId()
        {
            var c = User.FindFirst("id") ?? User.FindFirst(ClaimTypes.NameIdentifier);
            return c != null ? int.Parse(c.Value) : 0;
        }

        private static CalendarEventDto Map(CalendarEvent e) => new()
        {
            Id = e.Id,
            Title = e.Title,
            StartUtc = e.StartUtc,
            EndUtc = e.EndUtc,
            IsAllDay = e.IsAllDay,
            CalendarKey = e.CalendarKey
        };

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CalendarEventDto>>> Get(
            [FromQuery] DateTime? fromUtc,
            [FromQuery] DateTime? toUtc)
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            var q = _context.CalendarEvents.Where(e => e.UserId == userId);
            if (fromUtc.HasValue)
                q = q.Where(e => e.EndUtc >= fromUtc.Value);
            if (toUtc.HasValue)
                q = q.Where(e => e.StartUtc <= toUtc.Value);

            var list = await q.OrderBy(e => e.StartUtc).ToListAsync();
            return Ok(list.Select(Map));
        }

        [HttpPost]
        public async Task<ActionResult<CalendarEventDto>> Create([FromBody] CreateCalendarEventDto dto)
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();
            if (string.IsNullOrWhiteSpace(dto.Title)) return BadRequest();
            if (dto.EndUtc < dto.StartUtc) return BadRequest();

            var e = new CalendarEvent
            {
                UserId = userId,
                Title = dto.Title.Trim(),
                StartUtc = dto.StartUtc.Kind == DateTimeKind.Utc ? dto.StartUtc : dto.StartUtc.ToUniversalTime(),
                EndUtc = dto.EndUtc.Kind == DateTimeKind.Utc ? dto.EndUtc : dto.EndUtc.ToUniversalTime(),
                IsAllDay = dto.IsAllDay,
                CalendarKey = string.IsNullOrWhiteSpace(dto.CalendarKey) ? "events" : dto.CalendarKey!
            };

            _context.CalendarEvents.Add(e);
            await _context.SaveChangesAsync();
            return Ok(Map(e));
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateCalendarEventDto dto)
        {
            var userId = GetUserId();
            var e = await _context.CalendarEvents.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
            if (e == null) return NotFound();
            if (dto.EndUtc < dto.StartUtc) return BadRequest();

            e.Title = dto.Title.Trim();
            e.StartUtc = dto.StartUtc.Kind == DateTimeKind.Utc ? dto.StartUtc : dto.StartUtc.ToUniversalTime();
            e.EndUtc = dto.EndUtc.Kind == DateTimeKind.Utc ? dto.EndUtc : dto.EndUtc.ToUniversalTime();
            e.IsAllDay = dto.IsAllDay;
            e.CalendarKey = string.IsNullOrWhiteSpace(dto.CalendarKey) ? e.CalendarKey : dto.CalendarKey!;
            e.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var userId = GetUserId();
            var e = await _context.CalendarEvents.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
            if (e == null) return NotFound();
            _context.CalendarEvents.Remove(e);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
