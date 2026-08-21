namespace TodoListAPI.DTOs
{
    public class TagDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Color { get; set; } = "#808080";
    }

    public class CreateTagDto
    {
        public string Name { get; set; } = string.Empty;
        public string Color { get; set; } = "#808080";
    }

    public class UpdateTagDto
    {
        public string Name { get; set; } = string.Empty;
        public string Color { get; set; } = "#808080";
    }
}
