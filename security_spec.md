# Security Specification — Ngữ văn 6 · Bài 4

## 1. Data Invariants
1. **Owner-Only PII Isolation**: Private profile records at `/users/{userId}/private/{docId}` (containing `email` and `displayName`) are readable and writable strictly by the verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`).
2. **Progress Integrity**: Progress records at `/users/{userId}/progress/{progressId}` belong strictly to `userId == request.auth.uid`, enforce bounded `checkedGoals` (`size() <= 10`), bounded `visitedSteps` (`size() <= 25`), bounded `diligencePoints` (`0..50`), bounded quiz counters (`0..52`), immutable `userId` and `createdAt`, and server timestamps (`request.time`).
3. **Poem Integrity**: Saved Lục bát poems at `/users/{userId}/poems/{poemId}` require between 2 and 24 lines, bounded title/topic strings, immutable `userId` and `createdAt`, and server timestamps (`request.time`).
4. **Teacher Score Roster Isolation**: Academic summaries at `/studentScores/{scoreId}` exclude `email` PII, allow owner writes strictly where `scoreId == request.auth.uid`, and allow list/get reads for the verified bootstrapped teacher (`request.auth.token.email == 'linh.tonghoang@gmail.com' && request.auth.token.email_verified == true`).

## 2. Adversarial Test Vectors ("Dirty Dozen")
1. Unauthenticated read on `/users/u1/private/profile` -> `PERMISSION_DENIED`
2. Unverified email (`email_verified: false`) write on `/users/u1/private/profile` -> `PERMISSION_DENIED`
3. Cross-user read on `/users/u2/private/profile` by `u1` -> `PERMISSION_DENIED`
4. Cross-user list on `/users/u2/poems` by `u1` -> `PERMISSION_DENIED`
5. Shadow field injection (`isAdmin: true`) on `/users/u1/private/profile` create -> `PERMISSION_DENIED`
6. Shadow field injection (`role: 'admin'`) on `/users/u1/progress/bai4` update -> `PERMISSION_DENIED`
7. Client-forged timestamp (`createdAt` != `request.time`) on create -> `PERMISSION_DENIED`
8. Mutating immutable `userId` or `createdAt` on poem update -> `PERMISSION_DENIED`
9. Oversized `docId` (>128 chars or invalid chars) on `/users/u1/poems/{poemId}` -> `PERMISSION_DENIED`
10. Unbounded array (`lines.size() > 24`) on poem create -> `PERMISSION_DENIED`
11. Out-of-bounds `quizCorrectCount` (e.g., `999`) on progress update -> `PERMISSION_DENIED`
12. Wrong element type in `checkedGoals` (`[123]`) -> `PERMISSION_DENIED`
