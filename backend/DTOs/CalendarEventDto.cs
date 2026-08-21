namespace TodoListAPI.DTOs
{
    public class CalendarEventDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public DateTime StartUtc { get; set; }
        public DateTime EndUtc { get; set; }
        public bool IsAllDay { get; set; }
        public string CalendarKey { get; set; } = "events";
    }

    public class CreateCalendarEventDto
    {
        public string Title { get; set; } = string.Empty;
        public DateTime StartUtc { get; set; }
        public DateTime EndUtc { get; set; }
        public bool IsAllDay { get; set; }
        public string CalendarKey { get; set; } = "events";
    }

    public class UpdateCalendarEventDto
    {
        public string Title { get; set; } = string.Empty;
        public DateTime StartUtc { get; set; }
        public DateTime EndUtc { get; set; }
        public bool IsAllDay { get; set; }
        public string CalendarKey { get; set; } = "events";
    }
}
