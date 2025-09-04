using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TodoListAPI.Models
{
    public class Todo
    {
        public int Id { get; set; }

        public  string Title { get; set; } = string.Empty;
        public bool IsCompleted { get; set; }

        [ForeignKey("User")]
        public int? UserId { get; set; }   
        public User? User { get; set; }
    }
}
