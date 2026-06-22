# Day 5 - Spec Driven Development trong kỷ nguyên AI

> 📄 **Original document:** [Google Drive Link](https://drive.google.com/file/d/1kEtWZmFMTGYqe12jMiZPOi9zYcyFXfHF/view)

---

## Thông điệp quan trọng nhất

Google muốn bạn thay đổi tư duy:

- Ngày xưa: **Code → Test → Deploy**
- Ngày nay: **Spec → Agent → Test → Review → Deploy**

### Khác biệt

- Code không còn là tài sản quan trọng nhất.
- Thứ quan trọng bây giờ là:
  - **Specification (Spec)**
  - **Architecture**
  - **Rules**
  - **Tests**

AI có thể viết code, nhưng không thể tự quyết định hệ thống nên được xây dựng thế nào.

---

## Vai trò mới của Developer

- Ngày xưa: Developer = Người viết code.
- Ngày nay: Developer = Kiến trúc sư hệ thống.

### Con người tập trung:

- Thiết kế kiến trúc
- Viết đặc tả
- Viết test
- Định nghĩa quy tắc

### AI tập trung:

- Sinh code
- Sinh test
- Refactor
- Triển khai

Google gọi đây là: **Share Cognitive Load**  
👉 Đừng review code nữa, hãy review **thiết kế**.

---

## AI Reviewer

Không chỉ AI viết code, AI còn review code.

### Ví dụ:

- Pull Request → AI Review → AI tìm lỗi → AI comment → AI đề xuất
- Thậm chí: AI Review → AI sửa luôn

Google cho rằng đây sẽ là quy trình phổ biến trong tương lai.

### 3 cấp độ AI Code Review

1. **Tier 1**
   - Dùng dịch vụ có sẵn như Gemini Code Assist, Github AI Review
   - Ưu điểm: Nhanh, dễ dùng, không cần cấu hình
   - Nhược điểm: Không hiểu dự án của bạn

2. **Tier 2**
   - Tự viết rule review (ví dụ: không hardcode API key, không dùng `Any`, bắt buộc có unit test)
   - AI review dựa trên rule của team → phù hợp với hầu hết công ty

3. **Tier 3**
   - AI hiểu toàn bộ hệ thống (Code, Document, Ticket, Requirement, Architecture) → kết nối thành **Knowledge Graph**
   - Khi sửa một hàm, AI biết ảnh hưởng tới Payment, Billing, Mobile App, Reporting
   - Đây là cấp độ cao nhất dành cho hệ thống lớn

---

## Approval Fatigue

- Khi AI làm việc quá nhanh, Developer sẽ mệt mỏi vì phải **approve liên tục**.
- Ban đầu review kỹ, sau vài trăm lần sẽ approve mà không đọc.
- Google gọi đây là: **Approval Fatigue** (mệt mỏi vì xác nhận quá nhiều).

---

## Zero Trust Development

- Ý tưởng cực kỳ quan trọng: **Không tin AI, không tin Agent, không tin Tool.**
- Luôn giả định AI có thể sai.
- AI không xấu, AI chỉ đang cố hoàn thành nhiệm vụ, nhưng nó không hiểu hậu quả.

---

## Guardrails

- Guardrails giống hàng rào bảo vệ.
- Ví dụ:
  - AI được phép đọc file nhưng **không được xoá database**
  - AI được phép tạo email nhưng **không được gửi email thật**

👉 Ý tưởng: **Agent mạnh + Giới hạn rõ ràng = An toàn**

---

## Sandbox

- Thay vì AI chạy trên máy thật, hãy cho AI chạy trong **môi trường riêng biệt**.

---

## Human in The Loop (HITL)

- Có những việc AI **không được tự quyết định**:
  - Deploy product
  - Thay đổi database
  - Thanh toán tiền
  - Gửi email khách hàng

👉 AI làm việc nặng, con người chịu trách nhiệm cuối cùng.

---

## AI viết Test

- Ngày xưa: Developer viết code + test.
- Ngày nay: AI viết code + test.
- Con người review test.

👉 Mọi thay đổi đều phải có test đi kèm, **không có test thì không được merge**.

---

## Evaluation quan trọng hơn Test

- Test truyền thống: `2 + 2 = 4` → đúng hoặc sai.
- AI không hoạt động như vậy. Ví dụ: tóm tắt bài viết có thể đúng 90% hoặc 95%.
- Không có khái niệm đúng tuyệt đối → cần **Evaluation** (chấm điểm chất lượng thay vì đúng/sai).

---

## Policy Server

- Kiến trúc quan trọng khi xây AI Agent.
- Mọi hành động của Agent phải đi qua **Policy Server**.
- Ví dụ:
  - Agent muốn gửi email → Policy Server kiểm tra → Cho phép hoặc từ chối.

---

## Context Hygiene

- AI dễ bị **Context Hallucination**: thiếu thông tin thì tự bịa.
- Có thể vô tình làm lộ email, API key, URL nội bộ.
- Giải pháp:
  - Ẩn dữ liệu nhạy cảm
  - Dùng placeholder

---

## Tóm tắt toàn bộ Day 5

1. Code không còn là tài sản quan trọng nhất.
2. Spec, Architecture và Test mới là thứ quan trọng nhất.
3. AI viết code, con người thiết kế hệ thống.
4. Review thiết kế quan trọng hơn review syntax.
5. Không bao giờ tin AI hoàn toàn.
6. Luôn dùng Sandbox.
7. Luôn có Guardrails.
8. Việc quan trọng phải có Human Approval.
9. Evaluation quan trọng không kém Testing.
10. Tương lai của Software Engineering là: **Human + AI cùng phát triển phần mềm**.
