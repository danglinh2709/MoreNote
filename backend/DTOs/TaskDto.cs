using TodoListAPI.Models;

namespace TodoListAPI.DTOs
{
    public class TaskDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public DateTime? DueDate { get; set; }
        public DateTime? Reminder { get; set; }
        public TaskPriority Priority { get; set; }
        public bool IsCompleted { get; set; }
        public bool IsFlagged { get; set; }
        public int? NoteId { get; set; }
        public string? NoteTitle { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
    }

    public class CreateTaskDto
    {
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public DateTime? DueDate { get; set; }
        public DateTime? Reminder { get; set; }
        public TaskPriority Priority { get; set; } = TaskPriority.Medium;
        public bool IsFlagged { get; set; } = false;
        public int? NoteId { get; set; }
    }

    public class UpdateTaskDto
    {
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public DateTime? DueDate { get; set; }
        public DateTime? Reminder { get; set; }
        public TaskPriority Priority { get; set; }
        public bool IsCompleted { get; set; }
        public bool IsFlagged { get; set; }
        public int? NoteId { get; set; }
    }
}
