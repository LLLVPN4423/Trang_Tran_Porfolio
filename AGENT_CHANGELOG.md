# Agent changelog

Ghi **ngắn gọn** mỗi lần agent/user thay đổi có ý nghĩa. Mục mới **ở trên cùng** (reverse chronological).

**Template:**

```markdown
### YYYY-MM-DD — [tóm tắt 1 dòng]
- **Việc làm:** …
- **File:** `path/a`, `path/b`
- **Deploy/commit:** `hash` hoặc “chưa push”
- **Ghi chú:** (tuỳ chọn)
```

---

### 2026-12-08 — Cập nhật README và mô tả GitHub
- **Việc làm:** README khớp sản phẩm hiện tại (Trang Tran Hair, sections, stack, không Framer); `gh repo edit` description + topics.
- **File:** `README.md`
- **Deploy/commit:** (sau push)

### 2026-12-03 — Premium polish v2 (cards, About, nav CTA)
- **Việc làm:** Work cards editorial; About gọn 1 reveal + sticky ảnh; chips social; nav CTA đặt lịch; surface booking; grain hero; modal/contact polish.
- **File:** `index.css`, `About.tsx`, `LookbookCard.tsx`, `Navbar.tsx`, `SocialLinks.tsx`, `BookingForm.tsx`, `VideoModal.tsx`, `Hero.tsx`, `Lookbook.tsx`, `useActiveSection.ts`, `index.html`
- **Deploy/commit:** `03b60fb` (pushed `main`)

### 2026-12-02 — Premium UI pass (design system, nav, motion)
- **Việc làm:** Hệ thống typography/spacing (`section-title`, `btn-primary`, …); Lenis-aware scroll + active nav; thanh tiến độ; hero intro; CTA vàng → gold accent; gỡ `framer-motion`.
- **File:** `index.css`, `Navbar.tsx`, `SectionWrapper.tsx`, `Hero.tsx`, `Footer.tsx`, `ScrollReveal.tsx`, hooks mới, `App.tsx`, sections About/Contact/Lookbook/SalonTour, `BookingForm`, `LanguageToggle`, `package.json`
- **Deploy/commit:** `0a1f81d` (pushed `main`)
- **Ghi chú:** Build `npm run build` OK.

### 2026-11-05 — Thêm AGENTS.md + quy trình changelog
- **Việc làm:** Tạo `AGENTS.md` (context dự án cho agent), `AGENT_CHANGELOG.md`, rule Cursor `.cursor/rules/project-agent.mdc` (đọc context trước, ghi log sau).
- **File:** `AGENTS.md`, `AGENT_CHANGELOG.md`, `.cursor/rules/project-agent.mdc`
- **Deploy/commit:** `655e625` (pushed `main`)
- **Ghi chú:** Mục tiêu giảm token — agent không cần đọc full repo cho task thường.

### 2026-10-13 — Sửa link Drive 04/06/09 từ folder salon
- **Việc làm:** Map V04/V06/V09 sang file trong folder `1gvCApZ_AC3gktyngUcj6R8eiu5FXDrvr` (IMG_2858, IMG_3036, IMG_3040).
- **File:** `src/data/content.ts`
- **Deploy/commit:** `c36052e`

### 2026-10-13 — Vogamax Ambassador + quét link Drive
- **Việc làm:** Đổi thành tựu Ambassador Vogamax; script `verify-drive-links.mjs`.
- **File:** `src/data/content.ts`, `scripts/verify-drive-links.mjs`
- **Deploy/commit:** `1ed1d94`

### 2026-10-13 — Xóa slot Work 19–24; sửa V09 (lần trước)
- **File:** `src/data/content.ts`, `src/config/slots.ts`, `Lookbook.tsx`
- **Deploy/commit:** `41b7294`

### 2026-10-12 — Preview Drive + 5 clip + Vogamax (các commit trước)
- **Ghi chú:** `DriveVideoPreview`, V14–V18 Vogamax/extra clips, hero, pricing (nếu còn trên branch remote — kiểm tra `App.tsx` / `content.ts` hiện tại trước khi giả định).
