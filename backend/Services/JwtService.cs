//using System.Security.Claims;
//using System.Text;
//using TodoListAPI.Models;
//using System.IdentityModel.Tokens.Jwt;
//using Microsoft.IdentityModel.Tokens;



//namespace TodoListAPI.Services
//{
//    public class JwtService
//    {
//        private readonly IConfiguration _config; 

//        public JwtService(IConfiguration _config)
//        {
//            _config = _config;
//        }

//        public string GenerateToken (User user)
//        {
//            // Payload
//            var claims = new[]
//            {
//            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
//            new Claim(JwtRegisteredClaimNames.Email, user.Email),
//            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
//            // Claim là thông tin nhúng vào token 
//            };



//            // Tạo khóa bí mật (Secret Key)
//            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]));
//            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
//            // HmacSha256 để ký (Signature)




//            // Tạo token 
//            var token = new JwtSecurityToken(
//                 _config["Jwt:Issuer"],  //Issuer: ai cấp token (thường là tên hệ thống).
//                 _config["Jwt:Issuer"],  //Audience: token cấp cho ai (thường là client app).
//                 claims,                 //Claims: thông tin user.
//                 expires: DateTime.Now.AddHours(1),  //Expires: thời gian hết hạn → 1h.
//                 signingCredentials: creds  //SigningCredentials: chứa key + thuật toán ký.
//            );

//            return new JwtSecurityTokenHandler().WriteToken(token); //Chuyển JwtSecurityToken thành chuỗi xxxxx.yyyyy.zzzzz.
//            // Đây là token gửi về cho client


//        }
//    }
//}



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

        public string GenerateToken(User user)
        {
            if (string.IsNullOrEmpty(_config["Jwt:Key"]))
                throw new InvalidOperationException("JWT key is not configured");

            var claims = new[]
            {
                new Claim("id", user.Id.ToString()),
                new Claim(JwtRegisteredClaimNames.Email, user.Email)
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],    // phải trùng với ValidIssuer
                audience: _config["Jwt:Audience"], // phải trùng với ValidAudience
                claims: claims,
                expires: DateTime.Now.AddHours(1),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
