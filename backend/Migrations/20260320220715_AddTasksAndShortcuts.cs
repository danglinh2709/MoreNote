using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TodoListAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddTasksAndShortcuts : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql(@"
                IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Tasks' AND xtype='U')
                BEGIN
                    CREATE TABLE Tasks (
                        Id INT IDENTITY(1,1) PRIMARY KEY,
                        Title NVARCHAR(500) NOT NULL,
                        Description NVARCHAR(MAX) NULL,
                        DueDate DATETIME2 NULL,
                        Reminder DATETIME2 NULL,
                        Priority NVARCHAR(20) NOT NULL DEFAULT 'Medium',
                        IsCompleted BIT NOT NULL DEFAULT 0,
                        IsFlagged BIT NOT NULL DEFAULT 0,
                        CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
                        UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
                        NoteId INT NULL,
                        UserId INT NOT NULL,
                        CONSTRAINT FK_Tasks_Notes FOREIGN KEY (NoteId) REFERENCES Notes(Id) ON DELETE SET NULL,
                        CONSTRAINT FK_Tasks_Users FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE
                    );
                END
            ");

            migrationBuilder.Sql(@"
                IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Shortcuts' AND xtype='U')
                BEGIN
                    CREATE TABLE Shortcuts (
                        Id INT IDENTITY(1,1) PRIMARY KEY,
                        TargetId INT NOT NULL,
                        TargetName NVARCHAR(300) NOT NULL,
                        TargetType NVARCHAR(20) NOT NULL,
                        CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
                        UserId INT NOT NULL,
                        CONSTRAINT FK_Shortcuts_Users FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE
                    );
                END
            ");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("IF OBJECT_ID('Shortcuts', 'U') IS NOT NULL DROP TABLE Shortcuts;");
            migrationBuilder.Sql("IF OBJECT_ID('Tasks', 'U') IS NOT NULL DROP TABLE Tasks;");
        }
    }
}
