using System.Security.Cryptography;
using System.Text;

namespace TodoListAPI.Services
{
    public static class TokenUtil
    {
        public static string CreateRefreshToken()
        {
            var bytes = new byte[48];
            RandomNumberGenerator.Fill(bytes);
            return Convert.ToBase64String(bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_');
        }

        public static string Sha256Hex(string plain)
        {
            using var sha = SHA256.Create();
            return Convert.ToHexString(sha.ComputeHash(Encoding.UTF8.GetBytes(plain)));
        }
    }
}
