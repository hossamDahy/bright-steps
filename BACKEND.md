# دليل الربط مع الـ .NET

## 1) التشغيل
1. شغّل مشروع الـ API، وانسخ العنوان من `Properties/launchSettings.json` (applicationUrl).
2. حطه في `.env.development` في `BACKEND_URL`.
3. `npm run dev` ← الفرونت بينادي `/api/...` والـ proxy بيوصّله للـ .NET.

## 2) CORS (مطلوب عند الرفع/الاستضافة فقط، أثناء التطوير الـ proxy بيغني عنه)
في `Program.cs`:
```csharp
builder.Services.AddCors(o => o.AddPolicy("Frontend", p =>
    p.WithOrigins("http://localhost:5173")   // وفي الإنتاج دومين الموقع
     .AllowAnyHeader().AllowAnyMethod()));
// ...
app.UseCors("Frontend");   // قبل UseAuthentication
```

## 3) الشكل المتوقع للـ JSON (عدّل src/api/config.js لو مختلف)
- POST /api/auth/login        { email, password } → { token, user: { id, fullName, email, role } }
- POST /api/auth/admin-login  نفس الشكل
- POST /api/auth/register     { fullName, email, password, confirmPassword }
- POST /api/auth/forgot-password { email }
- POST /api/contact           { name, subject, email, message }
- GET  /api/dashboard/{ageGroup}  ← ageGroup: 3-5 | 5-8 | 8-12 | special-needs
        → { totalLearners, newUsers, completedTracks }
- الأخطاء: ProblemDetails القياسي من ASP.NET (title/detail/errors) أو { message }.
