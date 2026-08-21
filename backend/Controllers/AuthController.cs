using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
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
        private readonly IConfiguration _configuration;

        public AuthController(AppDbContext context, JwtService jwtService, IConfiguration configuration)
        {
            _context = context;
            _jwtService = jwtService;
            _configuration = configuration;
        }

        private int GetRefreshTokenDays()
        {
            if (int.TryParse(_configuration["Jwt:RefreshTokenDays"], out var d) && d > 0)
                return d;
            return 14;
        }

        private async Task<(string PlainToken, RefreshToken Entity)> IssueRefreshTokenAsync(User user)
        {
            var plain = TokenUtil.CreateRefreshToken();
            var hash = TokenUtil.Sha256Hex(plain);
            var entity = new RefreshToken
            {
                UserId = user.Id,
                TokenHash = hash,
                ExpiresAt = DateTime.UtcNow.AddDays(GetRefreshTokenDays()),
                CreatedAt = DateTime.UtcNow
            };
            _context.RefreshTokens.Add(entity);
            await _context.SaveChangesAsync();
            return (plain, entity);
        }

        [HttpPost("register")]
        [AllowAnonymous]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            if (await _context.Users.AnyAsync(u => u.Email == dto.Email))
                return BadRequest(new { success = false, message = "Email đã tồn tại" });

            var passwordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password);

            var user = new User
            {
                Username = dto.Username,
                Email = dto.Email,
                PasswordHash = passwordHash
            };

            try
            {
                _context.Users.Add(user);
                await _context.SaveChangesAsync();

                _context.UserSettings.Add(new UserSettings { UserId = user.Id });
                await _context.SaveChangesAsync();

                return Ok(new
                {
                    success = true,
                    message = "Đăng ký thành công",
                    user = new { user.Id, user.Username, user.Email }
                });
            }
            catch (Exception ex)
            {
                Console.WriteLine("Lỗi khi lưu user: " + ex.Message);
                return BadRequest(new { success = false, message = "Lỗi khi lưu dữ liệu" });
            }
        }

        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<IActionResult> Login([FromBody] LoginDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == dto.Email);
            if (user == null || !BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
                return Unauthorized(new { success = false, message = "Sai email hoặc mật khẩu" });

            var (accessToken, expiresIn) = _jwtService.CreateAccessToken(user);
            var (refreshPlain, _) = await IssueRefreshTokenAsync(user);

            return Ok(new
            {
                success = true,
                accessToken,
                token = accessToken,
                refreshToken = refreshPlain,
                expiresIn,
                user = new { user.Id, user.Username, user.Email }
            });
        }

        [HttpPost("refresh")]
        [AllowAnonymous]
        public async Task<IActionResult> Refresh([FromBody] RefreshTokenRequestDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.RefreshToken))
                return BadRequest(new { message = "Refresh token required" });

            var hash = TokenUtil.Sha256Hex(dto.RefreshToken);
            var existing = await _context.RefreshTokens
                .Include(rt => rt.User)
                .FirstOrDefaultAsync(rt => rt.TokenHash == hash);

            if (existing == null || existing.RevokedAt != null || existing.ExpiresAt < DateTime.UtcNow)
                return Unauthorized(new { message = "Invalid or expired refresh token" });

            existing.RevokedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            var (accessToken, expiresIn) = _jwtService.CreateAccessToken(existing.User);
            var (refreshPlain, _) = await IssueRefreshTokenAsync(existing.User);

            return Ok(new AuthTokensResponseDto
            {
                AccessToken = accessToken,
                RefreshToken = refreshPlain,
                ExpiresInSeconds = expiresIn
            });
        }

        [HttpPost("logout")]
        [Authorize]
        public async Task<IActionResult> Logout([FromBody] LogoutRequestDto? dto)
        {
            var userIdClaim = User.FindFirst("id");
            if (userIdClaim == null || !int.TryParse(userIdClaim.Value, out var userId))
                return Unauthorized();

            if (!string.IsNullOrWhiteSpace(dto?.RefreshToken))
            {
                var hash = TokenUtil.Sha256Hex(dto.RefreshToken);
                var rt = await _context.RefreshTokens.FirstOrDefaultAsync(x => x.TokenHash == hash && x.UserId == userId);
                if (rt != null)
                    rt.RevokedAt = DateTime.UtcNow;
            }
            else
            {
                var tokens = await _context.RefreshTokens.Where(x => x.UserId == userId && x.RevokedAt == null).ToListAsync();
                var now = DateTime.UtcNow;
                foreach (var t in tokens)
                    t.RevokedAt = now;
            }

            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
