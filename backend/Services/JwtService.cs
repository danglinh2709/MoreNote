using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using TodoListAPI.Models;

namespace TodoListAPI.Services
{
    public class JwtService
    {
        private readonly IConfiguration _config;

        public JwtService(IConfiguration config)
        {
            _config = config ?? throw new ArgumentNullException(nameof(config));
        }

        public int GetAccessTokenLifetimeSeconds()
        {
            if (int.TryParse(_config["Jwt:AccessTokenMinutes"], out var minutes) && minutes > 0)
                return minutes * 60;
            return 3600;
        }

        public (string Token, int ExpiresInSeconds) CreateAccessToken(User user)
        {
            if (string.IsNullOrEmpty(_config["Jwt:Key"]))
                throw new InvalidOperationException("JWT key is not configured");

            var expiresInSeconds = GetAccessTokenLifetimeSeconds();
            var expires = DateTime.UtcNow.AddSeconds(expiresInSeconds);

            var claims = new[]
            {
                new Claim("id", user.Id.ToString()),
                new Claim(JwtRegisteredClaimNames.Email, user.Email),
                new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: expires,
                signingCredentials: creds
            );

            var jwt = new JwtSecurityTokenHandler().WriteToken(token);
            return (jwt, expiresInSeconds);
        }

        /// <summary>Backward-compatible alias.</summary>
        public string GenerateToken(User user) => CreateAccessToken(user).Token;
    }
}
