using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TodoListAPI.Models
{
    public class Attachment
    {
        public int Id { get; set; }

        [ForeignKey(nameof(User))]
        public int UserId { get; set; }
        public User User { get; set; } = null!;

        [ForeignKey(nameof(Note))]
        public int NoteId { get; set; }
        public Note Note { get; set; } = null!;

        [Required]
        [MaxLength(512)]
        public string OriginalFileName { get; set; } = string.Empty;

        [MaxLength(256)]
        public string ContentType { get; set; } = string.Empty;

        public long SizeBytes { get; set; }

        /// <summary>Path under user upload root, e.g. {userId}/{guid}_{file}</summary>
        [Required]
        [MaxLength(1024)]
        public string StorageRelativePath { get; set; } = string.Empty;

        [MaxLength(64)]
        public string? Sha256Hex { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
