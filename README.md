# RepoLMS - AI Developer Onboarding Platform

This is a multi-tenant SaaS skeleton designed for software houses to automate developer onboarding by analyzing GitHub repositories.

## Tech Stack
- **Frontend**: React 19, Tailwind CSS, Lucide Icons, Framer Motion.
- **Backend**: .NET 8 Web API, EF Core, Octokit (GitHub API), JWT Auth.
- **AI**: Google Gemini API for code analysis and quiz generation.

## Getting Started (Local Development)

### 1. Backend (.NET Core)
1. Navigate to `/Backend/RepoLMS.Api`.
2. Restore dependencies: `dotnet restore`.
3. Update `appsettings.json` with your JWT keys and GitHub App credentials.
4. Run the API: `dotnet run`.

### 2. Frontend (React)
1. Navigate to the root directory.
2. Install dependencies: `npm install`.
3. Run the dev server: `npm run dev`.

## Key Features
- **Multi-Tenancy**: Data isolation per software house using `TenantId`.
- **RBAC**: Roles for Admin (Org owners), Moderators (Lead devs), and Users (New hires).
- **AI Context**: Automatically generates documentation from code structure.
- **Auto-Quizzes**: Tests new developers on the specific codebase they are joining.
