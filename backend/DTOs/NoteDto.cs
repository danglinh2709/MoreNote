using System;
using System.Collections.Generic;

namespace TodoListAPI.DTOs
{
    public class NoteDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string ContentHtml { get; set; } = string.Empty;
        public string ContentText { get; set; } = string.Empty;
        public string? SummaryText { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        public int ContentVersion { get; set; }
        public bool IsArchived { get; set; }
        public bool IsInTrash { get; set; }
        public DateTime? TrashedAt { get; set; }
        public int? NotebookId { get; set; }
        public string? NotebookName { get; set; }
        public List<TagDto> Tags { get; set; } = new List<TagDto>();
    }

    public class CreateNoteDto
    {
        public string Title { get; set; } = string.Empty;
        public string ContentHtml { get; set; } = string.Empty;
        public string ContentText { get; set; } = string.Empty;
        public int? NotebookId { get; set; }
        public List<int>? TagIds { get; set; }
    }

    public class UpdateNoteDto
    {
        public string? Title { get; set; }
        public string? ContentHtml { get; set; }
        public string? ContentText { get; set; }
        public int? NotebookId { get; set; }
        public List<int>? TagIds { get; set; }
        /// <summary>If set, must match server ContentVersion or 409 Conflict.</summary>
        public int? ExpectedContentVersion { get; set; }
    }

    public class NoteVersionDto
    {
        public int Id { get; set; }
        public int VersionNumber { get; set; }
        public string Title { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }
}
