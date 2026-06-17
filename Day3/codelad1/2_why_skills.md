# Agent Skills – Giải pháp cho Context Saturation

## 1. Vấn đề hiện tại

Các **Modern AI Agents** đã tiến hóa từ những listener đơn giản thành các reasoner phức tạp, có khả năng tích hợp với **local file systems** và **external tools** (thông qua **MCP servers**).

Tuy nhiên, việc nạp toàn bộ codebase và hàng trăm công cụ một cách bừa bãi dẫn đến:

- **Context Saturation**
- **Tool Bloat**

Ngay cả với **large context windows**, việc đổ 40–50k tokens công cụ không dùng vào bộ nhớ hoạt động gây ra:

- **High latency**
- **Financial waste**
- **Context rot** – mô hình bị nhiễu bởi dữ liệu không liên quan.

---

## 2. The Solution: Agent Skills

Để giải quyết vấn đề này, **Anthropic** đã giới thiệu **Agent Skills**, chuyển đổi kiến trúc từ **monolithic context loading** sang **Progressive Disclosure**.

Thay vì buộc mô hình phải "ghi nhớ" mọi workflow (như database migrations hoặc security audits) ngay từ đầu phiên, các năng lực này được đóng gói thành **modular, discoverable units**.

---

## 3. How It Works

- Ban đầu, mô hình chỉ được tiếp xúc với một **lightweight "menu" of metadata**.
- Nó chỉ nạp **procedural knowledge** (instructions và scripts) khi **user intent** khớp với một skill cụ thể.

### Ví dụ

Một developer yêu cầu **refactor authentication middleware**:

- Agent sẽ nạp **security context** liên quan.
- Không nạp các pipeline không liên quan (như CSS).

➡️ Kết quả: Giữ cho context **lean, fast, cost-effective**.
