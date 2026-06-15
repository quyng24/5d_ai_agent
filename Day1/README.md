# Day 1 - Vibe Coding dành cho Frontend Developer
> 📄 **Original document:** [Google Drive Link](https://drive.google.com/file/d/1wNEl8FMpTso8aXlb_joxgzparxi-0ciM/view)
## 🎯 Mục tiêu của Day 1
- Day 1 không dạy công cụ.  
- Day 1 muốn thay đổi cách suy nghĩ về lập trình trong thời đại AI.  

**Thông điệp chính:**  
Tương lai của lập trình không phải là viết nhiều code hơn.  
Tương lai của lập trình là mô tả bài toán tốt hơn và đánh giá kết quả tốt hơn.  

---

## 1. Vibe Coding là gì?
Vibe Coding là cách phát triển phần mềm bằng cách giao việc cho AI bằng ngôn ngữ tự nhiên.  

Thay vì:
- Viết từng dòng code  
- Tự tạo component  
- Tự cấu hình API  

Ta mô tả yêu cầu:  
> “Tạo trang quản lý sản phẩm bằng React, TypeScript, Tailwind, hỗ trợ tìm kiếm và phân trang.”  

AI sẽ tạo phần lớn code.

---

## 2. Vibe Coding rất mạnh nhưng không hoàn hảo
**Ưu điểm:**
- Tốc độ cực nhanh  
- Tạo prototype rất nhanh  
- Học công nghệ mới dễ hơn  
- Giảm thời gian viết code lặp lại  

**Nhược điểm:**
- AI có thể hiểu sai yêu cầu  
- Sinh ra code khó bảo trì  
- Dễ xuất hiện bug ẩn  
- Dễ tạo lỗ hổng bảo mật  

**Quy tắc:**  
Prototype bằng AI rất nhanh.  
Production vẫn cần kỹ năng kỹ sư phần mềm.  

---

## 3. Sự khác biệt giữa Junior và AI Era Engineer
- **Junior Developer**: “Làm thế nào để code chức năng này?”  
- **Middle Developer**: “Làm thế nào để thiết kế chức năng này?”  
- **Senior Developer**: “Làm thế nào để thiết kế hệ thống này?”  
- **AI Era Engineer**: “Làm thế nào để mô tả bài toán để AI thực hiện chính xác?”  

---

## 4. Agentic Engineering là gì?
Khái niệm quan trọng nhất của khóa học.  

- **Vibe Coding:** Yêu cầu → AI → Code  
- **Agentic Engineering:** Yêu cầu → Thiết kế → Test → AI → Đánh giá → Deploy  

**Nói đơn giản:**  
Không để AI tự làm mọi thứ.  
Xây dựng quy trình để AI làm đúng.  

---

## 5. Context Engineering quan trọng hơn Prompt Engineering
Nhiều người nghĩ: *“Prompt càng dài càng tốt.”* → Sai.  

AI cần:
- Đúng thông tin  
- Đúng ngữ cảnh  
- Đúng tài liệu liên quan  

**Ví dụ xấu:**  
“Sửa bug giúp tôi.”  

**Ví dụ tốt:**  
“Đây là Login.tsx.  
Đây là API đăng nhập.  
Lỗi xuất hiện khi refresh token hết hạn.”  

**Quy tắc:**  
Chất lượng context quan trọng hơn độ dài prompt.  

---

## 6. AGENTS.md là gì?
README dành riêng cho AI.  

**Ví dụ nội dung:**
- Công nghệ đang dùng  
- Coding convention  
- Kiến trúc dự án  
- Quy tắc bắt buộc  

**Ví dụ cụ thể:**
- React + TypeScript  
- Không dùng `any`  
- Sử dụng function component  
- API đặt trong `services`  
- Viết unit test  

👉 Mỗi project AI nên có **AGENTS.md**.  

---

## 7. Ba loại Coding Agent
### 🖊️ Editor Agent
Hoạt động trong IDE.  
Ví dụ: Cursor, Windsurf, Gemini Code Assist.  
Dùng khi: viết code, sửa code, hỏi đáp nhanh.  

### 💻 Terminal Agent
Hoạt động trong Terminal.  
Ví dụ: Claude Code, Codex CLI, Antigravity CLI.  
Dùng khi: refactor nhiều file, tạo tính năng lớn, chạy test tự động.  

### ☁️ Background Agent
Hoạt động trên Cloud.  
Dùng khi: giao nhiệm vụ dài, sửa bug, sinh Pull Request.  
Bạn giao việc rồi quay lại kiểm tra sau.  

---

## 8. Vai trò mới của lập trình viên
- Ngày xưa: Developer = Người viết code  
- Ngày nay: Developer = Người điều phối AI  

**Vai trò mới:**
- Phân tích yêu cầu  
- Thiết kế hệ thống  
- Kiểm tra AI  
- Đánh giá kết quả  
- Đảm bảo chất lượng  

---

## 9. Những kỹ năng không được bỏ
AI không thay thế:
- Debugging  
- System Design  
- Architecture  
- Code Review  
- Testing  

Nếu bỏ qua các kỹ năng này → bạn sẽ phụ thuộc hoàn toàn vào AI.  

---

## 10. Bài học quan trọng nhất của Day 1
AI làm cho việc sinh code trở nên rẻ.  

Nhưng thứ có giá trị nhất bây giờ là:
1. Hiểu bài toán  
2. Mô tả yêu cầu  
3. Thiết kế giải pháp  
4. Kiểm tra kết quả  
5. Đưa ra quyết định  

**Google tóm gọn:**  
> “Generation is solved. Verification, judgment, and direction are the new craft.”  

Tạm dịch:  
“Việc tạo ra code đang dần được giải quyết. Kiểm chứng, đánh giá và định hướng mới là kỹ năng cốt lõi của kỹ sư phần mềm.”
