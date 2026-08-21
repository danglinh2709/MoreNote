namespace TodoListAPI.DTOs
{
    public class NoteTemplateDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string ContentHtml { get; set; } = string.Empty;
        public string ContentText { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
    }

    public class CreateNoteTemplateDto
    {
        public string Title { get; set; } = string.Empty;
        public string ContentHtml { get; set; } = string.Empty;
        public string ContentText { get; set; } = string.Empty;
    }

    public class UpdateNoteTemplateDto
    {
        public string Title { get; set; } = string.Empty;
        public string ContentHtml { get; set; } = string.Empty;
        public string ContentText { get; set; } = string.Empty;
    }
}
