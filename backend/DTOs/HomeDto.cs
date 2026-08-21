namespace TodoListAPI.DTOs
{
    public class HomeDashboardDto
    {
        public List<HomeBannerDto> Banners { get; set; } = new();
        public List<HomeInspirationDto> Inspirations { get; set; } = new();
        public ScratchPadDto ScratchPad { get; set; } = new();
        public List<NoteDto> RecentNotes { get; set; } = new();
        public List<NoteDto> PinnedNotes { get; set; } = new();
        public List<TaskDto> DueSoonTasks { get; set; } = new();
        public HomeStatsDto Stats { get; set; } = new();
    }

    public class HomeBannerDto
    {
        public string Id { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public string Tone { get; set; } = "info";
        public string? LinkLabel { get; set; }
        public string? LinkHref { get; set; }
    }

    public class HomeInspirationDto
    {
        public string Id { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string IconKey { get; set; } = "sparkles";
        public string TemplateKind { get; set; } = "blank";
    }

    public class ScratchPadDto
    {
        public string Content { get; set; } = string.Empty;
        public DateTime UpdatedAt { get; set; }
    }

    public class HomeDismissDto
    {
        public string Type { get; set; } = string.Empty;
        public string Id { get; set; } = string.Empty;
    }

    public class HomeStatsDto
    {
        public int ActiveNoteCount { get; set; }
        public int NotebookCount { get; set; }
        public int OpenTaskCount { get; set; }
        public int TagCount { get; set; }
    }
}
