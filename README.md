# MoreNote

MoreNote is a comprehensive note-taking and to-do list web application. It features a modern React frontend and a robust ASP.NET Core backend with JWT authentication and SQL Server integration.

## 🚀 Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS 4
- **Routing**: React Router DOM 7
- **Editor**: React-Quill (Rich Text Editor)
- **Icons**: Lucide React, React Icons
- **Language**: TypeScript

### Backend
- **Framework**: ASP.NET Core Web API (.NET)
- **Database**: SQL Server
- **ORM**: Entity Framework Core
- **Authentication**: JWT (JSON Web Tokens)
- **API Documentation**: Swagger (OpenAPI)

## 📁 Project Structure

```
MoreNote/
├── backend/          # ASP.NET Core Web API project
└── frontend/         # React + Vite frontend project
```

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [.NET SDK](https://dotnet.microsoft.com/download) (v8.0 or compatible version)
- [SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads) (Express or Developer edition)

## 🚦 Getting Started

### 1. Database Setup

1. Open `backend/appsettings.json`.
2. Update the `DefaultConnection` string with your SQL Server instance details:
   ```json
   "ConnectionStrings": {
       "DefaultConnection": "Data Source=YOUR_SERVER_NAME;Initial Catalog=TodoListApi;Integrated Security=True;Encrypt=True;Trust Server Certificate=True"
   }
   ```
3. Open a terminal in the `backend` folder and run the migrations to create the database:
   ```bash
   cd backend
   dotnet ef database update
   ```

### 2. Running the Backend

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Start the API server:
   ```bash
   dotnet run
   ```
3. The API will be available at `http://localhost:xxxx` or `https://localhost:xxxx`.
4. You can access the Swagger UI documentation at `http://localhost:xxxx/swagger`.

### 3. Running the Frontend

1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. The frontend will be available at `http://localhost:5173`.

## 🔒 Authentication

The application uses JWT (JSON Web Tokens) for authentication. 
- Access tokens expire in 60 minutes.
- Refresh tokens are valid for 14 days.

Ensure that the JWT settings in `backend/appsettings.json` are securely configured in a production environment.

## 📝 License

This project is licensed under the MIT License.
