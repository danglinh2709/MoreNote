namespace TodoListAPI.Models
{
    public enum ShortcutTargetType { Note, Notebook, Tag }

    public class Shortcut
    {
        public int Id { get; set; }
        public int TargetId { get; set; }
        public string TargetName { get; set; } = string.Empty;
        public ShortcutTargetType TargetType { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // FK to User
        public int UserId { get; set; }
        public User? User { get; set; }
    }
}
