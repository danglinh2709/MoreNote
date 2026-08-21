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
    public class ScratchPadController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ScratchPadController(AppDbContext context)
        {
            _context = context;
        }

        private int GetUserId()
        {
            var c = User.FindFirst("id") ?? User.FindFirst(ClaimTypes.NameIdentifier);
            return c != null ? int.Parse(c.Value) : 0;
        }

        [HttpGet]
        public async Task<ActionResult<ScratchPadDto>> Get()
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            var pad = await _context.ScratchPads.FirstOrDefaultAsync(s => s.UserId == userId);
            if (pad == null)
            {
                pad = new ScratchPad { UserId = userId };
                _context.ScratchPads.Add(pad);
                await _context.SaveChangesAsync();
            }

            return Ok(new ScratchPadDto { Content = pad.Content, UpdatedAt = pad.UpdatedAt });
        }

        [HttpPut]
        public async Task<ActionResult<ScratchPadDto>> Put([FromBody] ScratchPadUpdateDto dto)
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            var pad = await _context.ScratchPads.FirstOrDefaultAsync(s => s.UserId == userId);
            if (pad == null)
            {
                pad = new ScratchPad { UserId = userId };
                _context.ScratchPads.Add(pad);
            }

            pad.Content = dto.Content ?? "";
            pad.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return Ok(new ScratchPadDto { Content = pad.Content, UpdatedAt = pad.UpdatedAt });
        }
    }
}
