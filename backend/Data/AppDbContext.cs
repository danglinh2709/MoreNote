using Microsoft.EntityFrameworkCore;
using TodoListAPI.Models;

namespace TodoListAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { 
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Todo> TodoItems { get; set; }

        public DbSet<Note> Notes { get; set; }
        public DbSet<Notebook> Notebooks { get; set; }
        public DbSet<Tag> Tags { get; set; }
        public DbSet<NoteTag> NoteTags { get; set; }

        public DbSet<TaskItem> Tasks { get; set; }
        public DbSet<Shortcut> Shortcuts { get; set; }

        public DbSet<RefreshToken> RefreshTokens { get; set; }
        public DbSet<UserSettings> UserSettings { get; set; }
        public DbSet<NoteVersion> NoteVersions { get; set; }
        public DbSet<Attachment> Attachments { get; set; }
        public DbSet<ScratchPad> ScratchPads { get; set; }
        public DbSet<CalendarEvent> CalendarEvents { get; set; }
        public DbSet<NoteTemplate> NoteTemplates { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // NoteTag many-to-many
            modelBuilder.Entity<NoteTag>()
                .HasKey(nt => new { nt.NoteId, nt.TagId });

            modelBuilder.Entity<NoteTag>()
                .HasOne(nt => nt.Note)
                .WithMany(n => n.NoteTags)
                .HasForeignKey(nt => nt.NoteId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<NoteTag>()
                .HasOne(nt => nt.Tag)
                .WithMany(t => t.NoteTags)
                .HasForeignKey(nt => nt.TagId)
                .OnDelete(DeleteBehavior.NoAction);

            // TaskItem -> Note (optional)
            modelBuilder.Entity<TaskItem>()
                .HasOne(t => t.Note)
                .WithMany()
                .HasForeignKey(t => t.NoteId)
                .OnDelete(DeleteBehavior.SetNull);

            // TaskItem -> User
            modelBuilder.Entity<TaskItem>()
                .HasOne(t => t.User)
                .WithMany()
                .HasForeignKey(t => t.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            // Shortcut -> User
            modelBuilder.Entity<Shortcut>()
                .HasOne(s => s.User)
                .WithMany()
                .HasForeignKey(s => s.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            // Convert enums to string in DB
            modelBuilder.Entity<TaskItem>()
                .Property(t => t.Priority)
                .HasConversion<string>();

            modelBuilder.Entity<Shortcut>()
                .Property(s => s.TargetType)
                .HasConversion<string>();

            modelBuilder.Entity<RefreshToken>()
                .HasOne(rt => rt.User)
                .WithMany(u => u.RefreshTokens)
                .HasForeignKey(rt => rt.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<UserSettings>()
                .HasOne(s => s.User)
                .WithOne(u => u.Settings)
                .HasForeignKey<UserSettings>(s => s.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<NoteVersion>()
                .HasOne(v => v.Note)
                .WithMany(n => n.Versions)
                .HasForeignKey(v => v.NoteId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Attachment>()
                .HasOne(a => a.User)
                .WithMany(u => u.Attachments)
                .HasForeignKey(a => a.UserId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<Attachment>()
                .HasOne(a => a.Note)
                .WithMany(n => n.Attachments)
                .HasForeignKey(a => a.NoteId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<ScratchPad>()
                .HasOne(s => s.User)
                .WithOne(u => u.ScratchPad)
                .HasForeignKey<ScratchPad>(s => s.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<CalendarEvent>()
                .HasOne(e => e.User)
                .WithMany(u => u.CalendarEvents)
                .HasForeignKey(e => e.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<NoteTemplate>()
                .HasOne(t => t.User)
                .WithMany(u => u.NoteTemplates)
                .HasForeignKey(t => t.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}