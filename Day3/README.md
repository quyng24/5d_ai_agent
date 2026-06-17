# AGENT SKILLS – CUNG CẤP "BÍ QUYẾT" CHO AI AGENT

> 📄 **Original document:** [Google Drive Link](https://drive.google.com/file/d/1Wso-CM4aAvTxFZa5wjBntKM3IVSg7PWW/view)

## 1. Định nghĩa Agent Skill

- **Agent Skill** là một primitive (đơn vị cơ bản) giúp Agent đa năng có năng lực chuyên môn theo yêu cầu.
- Giải quyết vấn đề **Procedural Memory** – giúp AI nhớ cách thực hiện công việc từng bước.

### Cấu trúc một Skill

- **SKILL.md** (bắt buộc)
- **scripts/** (mã thực thi)
- **references/** (tài liệu bổ trợ)
- **assets/** (template, schema)

### Mô hình tâm trí (Mental Model)

- **System prompt** = Bản năng
- **AGENTS.md** = Hướng dẫn chung của dự án
- **MCP** = Đôi tay (kết nối dữ liệu)
- **Skills** = Quy trình xử lý (Runbook)

---

## 2. Cơ chế Progressive Disclosure

- **Metadata (Name + Description)**: Luôn nằm trong ngữ cảnh để định tuyến.
- **SKILL.md Body**: Chỉ nạp khi Skill được kích hoạt.
- **Bundled resources**: Chỉ nạp khi thực sự cần thiết.

➡️ Kết quả: Giảm dung lượng context từ ~150.000 tokens xuống còn 2.000–6.000 tokens mà vẫn giữ nguyên năng lực xử lý.

---

## 3. Cách xây dựng một Skill

- **Path A (Chuyên gia viết)**: Chuyển đổi runbooks/guides thành SKILL.md.
  - Trường **Description** là thuật toán định tuyến để Agent quyết định có dùng Skill.
- **Path B (Meta-skills)**: Agent theo dõi quy trình thành công và tự "kết tinh" thành Skill mới.
  - Con người đóng vai trò kiểm duyệt.

---

## 4. Hệ thống đánh giá (Evaluating Skills)

Một Skill không có bài test thì chỉ là "hy vọng".

### 4 chế độ lỗi chính

- **Trigger Failure**: Gọi sai hoặc không đúng lúc. (Mục tiêu: >90% accuracy)
- **Execution Failure**: Kích hoạt đúng nhưng kết quả sai.
- **Token Budget Failure**: Thân bài Skill quá lớn (>5.000 tokens).
- **Regression**: Skill mới làm hỏng logic Skill cũ.

### Evaluation Toolkit

- **Eval-as-Unit-Test**: Test mỗi khi thay đổi code.
- **Golden Dataset**: Bộ 20+ câu hỏi mẫu.
- **LLM-as-Judge**: Model khác chấm điểm đầu ra.
- **Adversarial / Red-Team**: Thử nghiệm tiêu cực để kiểm tra kích hoạt sai.

---

## 5. Từ Prototype đến Production

Các cấp độ quyền hạn (Tiers of Authority):

- **Read-Only**: Chỉ truy vấn dữ liệu.
- **Draft-Only**: Tạo nội dung để con người duyệt.
- **Action-Allowed**: Được phép thực hiện hành động không đảo ngược (ví dụ: đặt hàng).
  - Yêu cầu qua kiểm thử Adversarial Red-teaming khắt khe.

---

## 6. Kiến trúc hệ thống nâng cao

- **DAG Orchestration**: Sử dụng đồ thị định tuyến thay vì nối chuỗi prompt ngẫu nhiên.
- **Capability Profiles**: Hồ sơ năng lực chuyên biệt cho từng trạng thái thực thi.
- **Shift Intelligence Left**: Chuyển quy tắc phức tạp thành code thực thi để đảm bảo ổn định.

---

## 7. Lời khuyên thực thi (Best Practices)

- **[Viết phần mềm, đừng viết luật](ca://s?q=Viết_phần_mềm_đừng_viết_luật)**: Dùng code thay cho chỉ dẫn cấm đoán.
- **[Một Skill, một nhiệm vụ](ca://s?q=Một_Skill_một_nhiệm_vụ)**: Nếu không mô tả được trong một câu, hãy chia nhỏ.
- **[Ưu tiên Skill chính chủ](ca://s?q=Ưu_tiên_Skill_chính_chủ)**: Dùng Skill từ nhà cung cấp chính thức.
- **[Đừng bắt đầu bằng Meta-skills](ca://s?q=Đừng_bắt_đầu_bằng_Meta_skills)**: Viết tay 50 Skill đầu tiên để hiểu quy trình.

---

## Thông điệp cuối cùng

Đầu tư vào một **thư viện Skills bền vững** quan trọng hơn đầu tư vào một Agent tùy chỉnh.  
Runtime có thể thay đổi, nhưng **Skills chính là tài sản trí tuệ tích lũy của doanh nghiệp**.
