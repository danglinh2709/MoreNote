using TodoListAPI.Models;

namespace TodoListAPI.DTOs
{
    public class ShortcutDto
    {
        public int Id { get; set; }
        public int TargetId { get; set; }
        public string TargetName { get; set; } = string.Empty;
        public ShortcutTargetType TargetType { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class CreateShortcutDto
    {
        public int TargetId { get; set; }
        public string TargetName { get; set; } = string.Empty;
        public ShortcutTargetType TargetType { get; set; }
    }
}
