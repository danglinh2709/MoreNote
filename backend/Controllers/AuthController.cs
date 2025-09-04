using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Org.BouncyCastle.Crypto.Generators;
using TodoListAPI.Data;
using TodoListAPI.DTOs;
using TodoListAPI.Models;
using TodoListAPI.Services;

namespace TodoListAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly JwtService _jwtService;

        public AuthController(AppDbContext context, JwtService jwtService)
        {
            _context = context;
            _jwtService = jwtService ?? throw new ArgumentNullException(nameof(jwtService));
        }

        [HttpPost("register")]
        [AllowAnonymous]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            // Kiểm tra email đã tồn tại chưa
            if (await _context.Users.AnyAsync(u => u.Email == dto.Email))
                return BadRequest(new { success = false, message = "Email đã tồn tại" });

            // Hash mật khẩu
            var passwordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password);

            var user = new User
            {
                Username = dto.Username,
                Email = dto.Email,
                PasswordHash = passwordHash
            };

            try
            {
                // Thêm user và lưu database
                _context.Users.Add(user);
                await _context.SaveChangesAsync();

                // Trả về thông tin user
                return Ok(new
                {
                    success = true,
                    message = "Đăng ký thành công",
                    user = new { user.Id, user.Username, user.Email }
                });
            }
            catch (Exception ex)
            {
                // Nếu lỗi khi lưu
                Console.WriteLine("Lỗi khi lưu user: " + ex.Message);
                return BadRequest(new { success = false, message = "Lỗi khi lưu dữ liệu" });
            }
        }


        [HttpPost("login")]
        [AllowAnonymous]

        public async Task<IActionResult> Login([FromBody] LoginDto dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState); // sẽ trả về chi tiết lỗi
            }

            var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == dto.Email);
            if (user == null || !BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
            {
                return Unauthorized(new { success = false, message = "Sai email hoặc mật khẩu" });
            }

            var token = _jwtService.GenerateToken(user);

            return Ok(new
            {
                success = true,
                token,
                user = new { user.Id, user.Username, user.Email }
            });

        }

    }
}
