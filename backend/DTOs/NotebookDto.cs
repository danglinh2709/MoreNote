using System;

namespace TodoListAPI.DTOs
{
    public class NotebookDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public int? UserId { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        public int NoteCount { get; set; }
    }

    public class CreateNotebookDto
    {
        public string Name { get; set; } = string.Empty;
    }
}
