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

        public ICollection<Todo> TodoItems { get; set; }

    }
}