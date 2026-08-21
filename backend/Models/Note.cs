using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TodoListAPI.Models
{
    public class Note
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string Title { get; set; } = string.Empty;

        public string ContentHtml { get; set; } = string.Empty;
        public string ContentText { get; set; } = string.Empty;

        [MaxLength(512)]
        public string? SummaryText { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        public bool IsArchived { get; set; }
        public bool IsInTrash { get; set; }
        public DateTime? TrashedAt { get; set; }

        /// <summary>Monotonic version for optimistic concurrency (client sends ExpectedContentVersion on save).</summary>
        public int ContentVersion { get; set; } = 1;

        [ForeignKey("User")]
        public int? UserId { get; set; }
        public User? User { get; set; }

        [ForeignKey("Notebook")]
        public int? NotebookId { get; set; }
        public Notebook? Notebook { get; set; }

        public ICollection<NoteTag> NoteTags { get; set; } = new List<NoteTag>();
        public ICollection<NoteVersion> Versions { get; set; } = new List<NoteVersion>();
        public ICollection<Attachment> Attachments { get; set; } = new List<Attachment>();
    }
}
