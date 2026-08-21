namespace TodoListAPI.DTOs
{
    public class AttachmentDto
    {
        public int Id { get; set; }
        public int NoteId { get; set; }
        public string? NoteTitle { get; set; }
        public string OriginalFileName { get; set; } = string.Empty;
        public string ContentType { get; set; } = string.Empty;
        public long SizeBytes { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}
