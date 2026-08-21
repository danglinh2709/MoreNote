# MoreNote - Backend

This is the backend API for MoreNote, built with ASP.NET Core and Entity Framework Core.

## 📦 Tech Stack

- **ASP.NET Core Web API**
- **Entity Framework Core**
- **SQL Server**
- **JWT Authentication**
- **Swagger/OpenAPI**

## 🚀 Getting Started

### Prerequisites

- .NET SDK
- SQL Server (LocalDB, Express, or standard)

### Configuration

Update the database connection string and JWT settings in `appsettings.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=YOUR_DB_SERVER;Initial Catalog=TodoListApi;Integrated Security=True;Trust Server Certificate=True"
  },
  "Jwt": {
    "Key": "Your_Super_Secret_Key_Here",
    "Issuer": "TodoListAPI",
    "Audience": "TodoListAPIUsers"
  }
}
```

### Database Migrations

Apply the Entity Framework migrations to create the database schema:

```bash
dotnet ef database update
```

### Running the API

Start the backend server:

```bash
dotnet run
```

### API Documentation

Once the server is running, navigate to `/swagger` in your browser to view the interactive API documentation and test the endpoints.

## 📁 File Uploads

The API supports file uploads (e.g., attachments). Uploaded files are stored in the `uploads/` directory at the root of the backend project. The maximum request body size is configured to 50MB.
