namespace TodoListAPI.DTOs
{
    public class RefreshTokenRequestDto
    {
        public required string RefreshToken { get; set; }
    }

    public class LogoutRequestDto
    {
        public string? RefreshToken { get; set; }
    }

    public class AuthTokensResponseDto
    {
        public required string AccessToken { get; set; }
        public required string RefreshToken { get; set; }
        public int ExpiresInSeconds { get; set; }
    }

    public class MeResponseDto
    {
        public int Id { get; set; }
        public string Username { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Plan { get; set; } = "free";
        public int? DefaultNotebookId { get; set; }
        public string? Theme { get; set; }
    }
}
