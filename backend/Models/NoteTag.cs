using System.ComponentModel.DataAnnotations.Schema;

namespace TodoListAPI.Models
{
    public class NoteTag
    {
        [ForeignKey("Note")]
        public int NoteId { get; set; }
        public Note? Note { get; set; }

        [ForeignKey("Tag")]
        public int TagId { get; set; }
        public Tag? Tag { get; set; }
    }
}
