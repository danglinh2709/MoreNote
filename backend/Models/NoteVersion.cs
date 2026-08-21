using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TodoListAPI.Models
{
    public class NoteVersion
    {
        public int Id { get; set; }

        [ForeignKey(nameof(Note))]
        public int NoteId { get; set; }
        public Note Note { get; set; } = null!;

        public int VersionNumber { get; set; }

        [Required]
        public string Title { get; set; } = string.Empty;
        public string ContentHtml { get; set; } = string.Empty;
        public string ContentText { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
