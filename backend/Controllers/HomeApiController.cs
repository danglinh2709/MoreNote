using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.Text.Json;
using System.Text.Json.Serialization;
using TodoListAPI.Data;
using TodoListAPI.DTOs;
using TodoListAPI.Models;

namespace TodoListAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/home")]
    public class HomeApiController : ControllerBase
    {
        private static readonly List<HomeBannerDto> SourceBanners = new()
        {
            new HomeBannerDto
            {
                Id = "morenote-terms",
                Message = "We’ve updated our product experience. Review the latest Terms of Service and Privacy policy for your workspace.",
                Tone = "info",
                LinkLabel = "View terms",
                LinkHref = "/company"
            }
        };

        private static readonly List<HomeInspirationDto> SourceInspirations = new()
        {
            new HomeInspirationDto
            {
                Id = "reading-list",
                Title = "Reading list",
                Description = "Keep track of the books and articles you've read.",
                IconKey = "book",
                TemplateKind = "reading-list"
            },
            new HomeInspirationDto
            {
                Id = "ideas",
                Title = "Ideas",
                Description = "Brainstorm ideas for your next project.",
                IconKey = "idea",
                TemplateKind = "ideas"
            },
            new HomeInspirationDto
            {
                Id = "recipes",
                Title = "Recipes",
                Description = "Write down your favorite recipes and tweaks.",
                IconKey = "recipe",
                TemplateKind = "recipes"
            }
        };

        private readonly AppDbContext _context;

        public HomeApiController(AppDbContext context)
        {
            _context = context;
        }

        private int GetUserId()
        {
            var c = User.FindFirst("id") ?? User.FindFirst(ClaimTypes.NameIdentifier);
            return c != null ? int.Parse(c.Value) : 0;
        }

        private static NoteDto MapNote(Note n) => new()
        {
            Id = n.Id,
            Title = n.Title,
            ContentHtml = n.ContentHtml,
            ContentText = n.ContentText,
            SummaryText = n.SummaryText,
            CreatedAt = n.CreatedAt,
            UpdatedAt = n.UpdatedAt,
            ContentVersion = n.ContentVersion,
            IsArchived = n.IsArchived,
            IsInTrash = n.IsInTrash,
            TrashedAt = n.TrashedAt,
            NotebookId = n.NotebookId,
            NotebookName = n.Notebook?.Name,
            Tags = n.NoteTags.Select(nt => new TagDto
            {
                Id = nt.TagId,
                Name = nt.Tag?.Name ?? "",
                Color = nt.Tag?.Color ?? ""
            }).ToList()
        };

        private sealed class UiPrefsData
        {
            [JsonPropertyName("dismissedBannerIds")]
            public List<string> DismissedBannerIds { get; set; } = new();

            [JsonPropertyName("dismissedInspirationIds")]
            public List<string> DismissedInspirationIds { get; set; } = new();
        }

        private static UiPrefsData ParsePrefs(string? json)
        {
            if (string.IsNullOrWhiteSpace(json)) return new UiPrefsData();
            try
            {
                return JsonSerializer.Deserialize<UiPrefsData>(json, new JsonSerializerOptions { PropertyNameCaseInsensitive = true })
                       ?? new UiPrefsData();
            }
            catch
            {
                return new UiPrefsData();
            }
        }

        private static string SerializePrefs(UiPrefsData p) =>
            JsonSerializer.Serialize(p, new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase });

        [HttpGet]
        public async Task<ActionResult<HomeDashboardDto>> GetHome()
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            var settings = await _context.UserSettings.FirstOrDefaultAsync(s => s.UserId == userId);
            if (settings == null)
            {
                settings = new UserSettings { UserId = userId };
                _context.UserSettings.Add(settings);
                await _context.SaveChangesAsync();
            }

            var prefs = ParsePrefs(settings.UiPreferencesJson);

            var banners = SourceBanners
                .Where(b => !prefs.DismissedBannerIds.Contains(b.Id))
                .ToList();
            var inspirations = SourceInspirations
                .Where(i => !prefs.DismissedInspirationIds.Contains(i.Id))
                .ToList();

            var pad = await _context.ScratchPads.FirstOrDefaultAsync(s => s.UserId == userId);
            if (pad == null)
            {
                pad = new ScratchPad { UserId = userId, Content = "" };
                _context.ScratchPads.Add(pad);
                await _context.SaveChangesAsync();
            }

            var activeNotes = _context.Notes.Where(n => n.UserId == userId && !n.IsInTrash && !n.IsArchived);

            var recent = await _context.Notes
                .Include(n => n.Notebook)
                .Include(n => n.NoteTags).ThenInclude(nt => nt.Tag)
                .Where(n => n.UserId == userId && !n.IsInTrash && !n.IsArchived)
                .OrderByDescending(n => n.UpdatedAt)
                .Take(12)
                .ToListAsync();

            var dueSoon = await _context.Tasks
                .Include(t => t.Note)
                .Where(t => t.UserId == userId && !t.IsCompleted && t.DueDate != null && t.DueDate <= DateTime.UtcNow.AddDays(7))
                .OrderBy(t => t.DueDate)
                .Take(10)
                .Select(t => new TaskDto
                {
                    Id = t.Id,
                    Title = t.Title,
                    Description = t.Description,
                    DueDate = t.DueDate,
                    Reminder = t.Reminder,
                    Priority = t.Priority,
                    IsCompleted = t.IsCompleted,
                    IsFlagged = t.IsFlagged,
                    NoteId = t.NoteId,
                    NoteTitle = t.Note != null ? t.Note.Title : null,
                    CreatedAt = t.CreatedAt,
                    UpdatedAt = t.UpdatedAt
                })
                .ToListAsync();

            var stats = new HomeStatsDto
            {
                ActiveNoteCount = await activeNotes.CountAsync(),
                NotebookCount = await _context.Notebooks.CountAsync(nb => nb.UserId == userId),
                OpenTaskCount = await _context.Tasks.CountAsync(t => t.UserId == userId && !t.IsCompleted),
                TagCount = await _context.Tags.CountAsync(t => t.UserId == userId)
            };

            return Ok(new HomeDashboardDto
            {
                Banners = banners,
                Inspirations = inspirations,
                ScratchPad = new ScratchPadDto { Content = pad.Content, UpdatedAt = pad.UpdatedAt },
                RecentNotes = recent.Select(MapNote).ToList(),
                PinnedNotes = new List<NoteDto>(),
                DueSoonTasks = dueSoon,
                Stats = stats
            });
        }

        [HttpPost("dismiss")]
        public async Task<IActionResult> Dismiss([FromBody] HomeDismissDto dto)
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();
            if (string.IsNullOrWhiteSpace(dto.Type) || string.IsNullOrWhiteSpace(dto.Id))
                return BadRequest();

            var settings = await _context.UserSettings.FirstOrDefaultAsync(s => s.UserId == userId);
            if (settings == null)
            {
                settings = new UserSettings { UserId = userId };
                _context.UserSettings.Add(settings);
            }

            var prefs = ParsePrefs(settings.UiPreferencesJson);
            var t = dto.Type.ToLowerInvariant();
            if (t == "banner")
            {
                if (!prefs.DismissedBannerIds.Contains(dto.Id))
                    prefs.DismissedBannerIds.Add(dto.Id);
            }
            else if (t == "inspiration")
            {
                if (!prefs.DismissedInspirationIds.Contains(dto.Id))
                    prefs.DismissedInspirationIds.Add(dto.Id);
            }
            else return BadRequest();

            settings.UiPreferencesJson = SerializePrefs(prefs);
            settings.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
