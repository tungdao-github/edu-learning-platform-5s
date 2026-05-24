# LMS Implementation Plan

Muc tieu la mo rong template .NET 10 + Next.js 16 hien co thanh nen tang hoc truc tuyen, khong thay doi kien truc goc.

## Cau truc giu nguyen

- `MyProject`: ASP.NET Core host, Identity, OpenAPI, health checks, request logs, background jobs.
- `MyProject.ServiceModel`: DTO, AutoQuery contracts, enum va model chia se.
- `MyProject.ServiceInterface`: service implementations, payment webhooks, AI orchestration, email jobs.
- `MyProject.Client`: Next.js App Router, static export, UI cho client/instructor/admin.
- `MyProject.Tests`: integration va unit tests.

## Phase uu tien

1. Identity roles: Student, Instructor, Admin, Affiliate.
2. Course catalog: category, course, section, lesson, review.
3. Commerce: cart, order, coupon, MoMo/VNPay/ZaloPay callbacks.
4. Learning: enrollment, progress, note timestamp, Q&A, quiz.
5. Instructor: course builder, upload pipeline, analytics, payout.
6. Admin: moderation, reports, users, orders, categories, coupons.
7. AI: course advisor, FAQ assistant, learning support.
8. Hardening: SEO, i18n, accessibility, tests, deployment.

## Integration points

- Payment callbacks should live in `MyProject.ServiceInterface` and verify provider signatures before activating enrollments.
- File storage can be a separate service later, but the LMS model should store only URLs and metadata.
- AI chat should reuse `Configure.AI.Chat.cs` and add LMS-specific prompts/data retrieval.
- Admin UI can keep ServiceStack `/admin-ui`; custom LMS admin pages live under `/admin/lms`.
