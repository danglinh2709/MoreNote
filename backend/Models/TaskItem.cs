namespace TodoListAPI.Models
{
    public enum TaskPriority { Low, Medium, High }

    public class TaskItem
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public DateTime? DueDate { get; set; }
        public DateTime? Reminder { get; set; }
        public TaskPriority Priority { get; set; } = TaskPriority.Medium;
        public bool IsCompleted { get; set; } = false;
        public bool IsFlagged { get; set; } = false;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        // FK to Note (nullable)
        public int? NoteId { get; set; }
        public Note? Note { get; set; }

        // FK to User
        public int UserId { get; set; }
        public User? User { get; set; }
    }
}
