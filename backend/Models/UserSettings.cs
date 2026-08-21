using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TodoListAPI.Models
{
    public class UserSettings
    {
        [Key]
        [ForeignKey(nameof(User))]
        public int UserId { get; set; }
        public User User { get; set; } = null!;

        public int? DefaultNotebookId { get; set; }

        [MaxLength(32)]
        public string? Theme { get; set; }

        /// <summary>JSON: widget order, pinned note ids, etc.</summary>
        public string? HomeLayoutJson { get; set; }

        /// <summary>JSON: dismissedBannerIds[], dismissedInspirationIds[], etc.</summary>
        public string? UiPreferencesJson { get; set; }

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
