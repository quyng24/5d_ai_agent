# 7. Installing Agent Skills using npx skills

## Giới thiệu

**npx skills** là một công cụ dòng lệnh (CLI) được phát triển bởi Vercel Labs, đóng vai trò như một **package manager cho AI agents** (ví dụ: Antigravity, Claude Code, GitHub Copilot, Cursor, và Cline). Đây là CLI dành cho hệ sinh thái **open agent skills**.

## Vị trí cài đặt

Khi bạn tải và cài đặt Agent Skills bằng `npx skills`, các kỹ năng sẽ được đặt trong thư mục:`\~/.agents/skills`

- Các công cụ như **Antigravity** có thể nhận diện các kỹ năng từ thư mục này.
- Tuy nhiên, **Antigravity CLI** hiện tại **không tự động** nhận diện từ đây.

## Cách sử dụng với Antigravity CLI

Để Antigravity CLI nhận diện được các kỹ năng, bạn cần **sao chép** chúng từ `~/.agents/skills` sang một trong hai phạm vi sau:

- **Project Scope**: `<project-root>/.agent/skills/`
- **Global Scope**: `~/.gemini/antigravity-cli/skills/`

---
📌 Tóm lại: `npx skills` giúp bạn quản lý và cài đặt Agent Skills dễ dàng, nhưng để sử dụng với **Antigravity CLI**, bạn cần di chuyển các kỹ năng sang thư mục phù hợp với phạm vi dự án hoặc phạm vi toàn cục.