-- Run on SQL Server when API is stopped (or use EF migration after dotnet ef migrations add).
-- Idempotent guards for dev environments.

IF COL_LENGTH('dbo.UserSettings', 'UiPreferencesJson') IS NULL
  ALTER TABLE dbo.UserSettings ADD UiPreferencesJson NVARCHAR(MAX) NULL;

IF OBJECT_ID('dbo.ScratchPads', 'U') IS NULL
BEGIN
  CREATE TABLE dbo.ScratchPads (
    UserId INT NOT NULL PRIMARY KEY,
    Content NVARCHAR(MAX) NOT NULL CONSTRAINT DF_ScratchPads_Content DEFAULT(''),
    UpdatedAt DATETIME2 NOT NULL CONSTRAINT DF_ScratchPads_UpdatedAt DEFAULT (GETUTCDATE()),
    CONSTRAINT FK_ScratchPads_Users FOREIGN KEY (UserId) REFERENCES dbo.Users(Id) ON DELETE CASCADE
  );
END

IF OBJECT_ID('dbo.CalendarEvents', 'U') IS NULL
BEGIN
  CREATE TABLE dbo.CalendarEvents (
    Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    UserId INT NOT NULL,
    Title NVARCHAR(500) NOT NULL,
    StartUtc DATETIME2 NOT NULL,
    EndUtc DATETIME2 NOT NULL,
    IsAllDay BIT NOT NULL DEFAULT 0,
    CalendarKey NVARCHAR(64) NOT NULL DEFAULT N'events',
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CONSTRAINT FK_CalendarEvents_Users FOREIGN KEY (UserId) REFERENCES dbo.Users(Id) ON DELETE CASCADE
  );
  CREATE INDEX IX_CalendarEvents_UserId_Start ON dbo.CalendarEvents(UserId, StartUtc);
END

IF OBJECT_ID('dbo.NoteTemplates', 'U') IS NULL
BEGIN
  CREATE TABLE dbo.NoteTemplates (
    Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    UserId INT NOT NULL,
    Title NVARCHAR(300) NOT NULL,
    ContentHtml NVARCHAR(MAX) NOT NULL CONSTRAINT DF_NoteTemplates_Html DEFAULT(''),
    ContentText NVARCHAR(MAX) NOT NULL CONSTRAINT DF_NoteTemplates_Text DEFAULT(''),
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CONSTRAINT FK_NoteTemplates_Users FOREIGN KEY (UserId) REFERENCES dbo.Users(Id) ON DELETE CASCADE
  );
  CREATE INDEX IX_NoteTemplates_UserId_Updated ON dbo.NoteTemplates(UserId, UpdatedAt DESC);
END
