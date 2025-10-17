flowchart TD
    Start[User visits site] --> SignIn[Sign In Page]
    Start --> SignUp[Sign Up Page]
    SignIn --> AuthRequest[API Auth Route]
    SignUp --> AuthRequest
    AuthRequest --> DB[Database PostgreSQL Drizzle ORM]
    DB --> AuthRequest
    AuthRequest --> AuthDecision{Auth success}
    AuthDecision -->|yes| Dashboard[Dashboard Page]
    AuthDecision -->|no| Error[Show Authentication Error]
    Dashboard --> DataFetch[Fetch Data from Data JSON]
    Dashboard --> ThemeToggle[Theme Toggle Component]