# 🛡️ Vibe Coding: Vibe Coding Agent Security & Evaluation (Day 4 Summary)

> 📄 **Original document:** [Google Drive Link](https://drive.google.com/file/d/1kEtWZmFMTGYqe12jMiZPOi9zYcyFXfHF/view)

---

## 🎯 Hai Trụ Cột Chính (Core Goals)

Google nhấn mạnh rằng để một hệ thống AI thực sự sẵn sàng cho môi trường doanh nghiệp, chúng ta phải giải quyết đồng thời hai bài toán:

1.  **Security (Bảo mật):** AI có làm điều gì nguy hiểm hoặc gây hại cho hệ thống không?
2.  **Evaluation (Đánh giá):** AI có thực sự làm đúng ý đồ (intent) của người dùng không?

### 💡 Ví dụ minh họa

| Tình huống                    | Kết quả kỹ thuật                                                  |  Security   | Evaluation  | Kết luận      |
| :---------------------------- | :---------------------------------------------------------------- | :---------: | :---------: | :------------ |
| **Tạo chức năng đăng nhập**   | Build thành công, chạy mượt nhưng lộ API Key & không check quyền. | ❌ Thất bại |   ✅ Đạt    | **Nguy hiểm** |
| **Yêu cầu Dashboard đẹp hơn** | Không lỗi, không bug, nhưng giao diện vẫn xấu.                    |   ✅ Đạt    | ❌ Thất bại | **Vô dụng**   |

> **⚠️ Keyword:** `Security ≠ Quality`. Một Agent có thể cực kỳ an toàn nhưng lại hoàn toàn vô dụng.

---

## 🧩 Bài học số 1: AI không phải là Agent

Một mô hình ngôn ngữ lớn (LLM) đơn thuần chỉ là "bộ não". Để trở thành một **Agent** thực thụ, nó cần một bộ khung điều khiển gọi là **Harness**:

- **Memory:** Trí nhớ ngữ cảnh.
- **Tools:** Công cụ thực thi (Terminal, Browser, API).
- **Permissions:** Quyền hạn truy cập.
- **Guardrails:** Hàng rào bảo vệ.
- **Runtime:** Môi trường thực thi.

---

## 🔄 Bài học số 2 & 3: Vibe Loop & Sandbox

Trong Vibe Coding, quy trình thường là:
`Prompt` ➡️ `AI Code` ➡️ `Run` ➡️ `Error` ➡️ `AI Sửa` ➡️ `Run lại`.
Google gọi đây là **Vibe Loop**.

### Nguyên tắc bảo mật:

- **Mọi code AI sinh ra đều không đáng tin.**
- **Bắt buộc phải có Sandbox:** Mọi đoạn mã AI viết ra phải được chạy trong một môi trường cô lập (như GVisor) trước khi đưa vào Production.

---

## ⚠️ Bài học số 4: Slopsquatting (Tấn công chuỗi cung ứng)

Đây là một kiểu tấn công mới nhắm vào sự "ảo tưởng" của AI:

1.  AI tưởng tượng ra một package không tồn tại (ví dụ: `super-auth-react`).
2.  Hacker biết điều này và tạo một package thật cùng tên nhưng chứa mã độc.
3.  AI tự động thực hiện `npm install` và hệ thống của bạn bị nhiễm độc.

---

## 🎨 Bài học số 5: Lỗ hổng Frontend

AI thường ưu tiên cách **nhanh nhất** để code chạy được, dẫn đến các sai lầm phổ biến:

- Để lộ `API_KEY` ngay tại Client-side.
- Kiểm tra quyền truy cập (Admin check) chỉ bằng Javascript ở Frontend.

---

## 🔑 Bài học số 6: Quyền hạn JIT (Just-In-Time Access)

Agent không nên có quyền hạn vĩnh viễn hoặc toàn quyền (Full access). Thay vào đó:

1.  Cấp quyền cụ thể cho Task A.
2.  Task hoàn thành.
3.  **Thu hồi quyền ngay lập tức.**

---

## ✅ Bài học số 7: Vibe Diff - Đừng "Approve" mù quáng

Thói quen nguy hiểm nhất là **"It works, ship it"** (Chạy được là deploy). Để tránh "mệt mỏi vì xác nhận", Google đề xuất **Vibe Diff**:

Thay vì đọc 1000 dòng code SQL phức tạp, con người sẽ đọc bản tóm tắt bằng ngôn ngữ tự nhiên:

- _"Tôi sẽ sửa file A, thêm API B và xóa bảng C"_.
- Nếu thấy đúng ý đồ ➡️ **Approve**.

---

## 📊 Bài học số 8: Đánh giá Agent (Evaluation)

Đừng chỉ đánh giá Agent qua việc nó có tạo ra code hay không. Hãy đánh giá dựa trên:

### 1. Intent Satisfaction (Mức độ thỏa mãn ý đồ)

Đây là thước đo quan trọng nhất. AI có hiểu đúng yêu cầu "làm dashboard đẹp hơn" hay không?

### 2. Autonomous Benchmarking (Đánh giá tự hành)

Sử dụng các hệ thống như **Kaggle SAE** để Agent tự:

- Lấy câu hỏi.
- Tự khởi tạo Sandbox.
- Tự giải quyết vấn đề đa bước.
- Sử dụng LLM khác làm "giám khảo" (LLM-as-a-judge) để chấm điểm khách quan.
