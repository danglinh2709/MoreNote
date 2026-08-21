using System.ComponentModel.DataAnnotations;

namespace TodoListAPI.Models
{
    public class User
    {
        public int Id { get; set; }

        [Required]
        public required string Username { get; set; }

        [Required]
        public required string PasswordHash { get; set; }

        [Required]
        public required string Email { get; set; }

        public ICollection<Todo> TodoItems { get; set; } = new List<Todo>();
        public ICollection<Note> Notes { get; set; } = new List<Note>();
        public ICollection<Notebook> Notebooks { get; set; } = new List<Notebook>();
        public ICollection<Tag> Tags { get; set; } = new List<Tag>();
        public ICollection<RefreshToken> RefreshTokens { get; set; } = new List<RefreshToken>();
        public UserSettings? Settings { get; set; }
        public ScratchPad? ScratchPad { get; set; }
        public ICollection<Attachment> Attachments { get; set; } = new List<Attachment>();
        public ICollection<CalendarEvent> CalendarEvents { get; set; } = new List<CalendarEvent>();
        public ICollection<NoteTemplate> NoteTemplates { get; set; } = new List<NoteTemplate>();
    }
}