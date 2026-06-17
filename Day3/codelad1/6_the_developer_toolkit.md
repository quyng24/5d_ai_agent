# 6. Bộ công cụ dành cho lập trình viên (Agents CLI Skills)

## Mô hình: "Action & Lifecycle" (Hành động & Vòng đời)

Phát triển AI Agent thường bao gồm các tác vụ lặp lại trong vòng đời dự án:

- Khởi tạo file mã nguồn mẫu (**scaffolding boilerplate**)
- Cấu hình môi trường thực thi (**runtime**) tại máy cục bộ
- Chạy thử các câu lệnh test (**test prompts**)
- Khởi động môi trường thử nghiệm tương tác (**playgrounds**)

Thay vì phải tự đoán cấu trúc hoặc viết cấu hình từ đầu, **Agents CLI Skills** đóng gói kiến thức vòng đời này thành các kỹ năng chuyên biệt.

## So sánh Agent CLI và ADK

- **Agent CLI Skills**: tập trung vào tự động hóa trên Terminal, giúp khởi tạo, kiểm thử và triển khai Agent tại máy cục bộ.
- **Agent Development Kit (ADK)**: tập trung vào khung lập trình (**programmatic framework**) — cung cấp SDK, API và bản thiết kế cấu trúc để xây dựng và điều phối AI Agent.

Khi kết nối với Google Cloud, Agent CLI Skills có thể triển khai trực tiếp vào hạ tầng doanh nghiệp (Vertex AI, Cloud Run), dễ dàng tích hợp vào pipeline **CI/CD**.

---

## Cách cài đặt

Đảm bảo đã cài đặt **Python 3.11+**, **Node.js**, và trình quản lý gói **uv**. Sau đó chạy:

```bash
uvx google-agents-cli setup
```

Lệnh này sẽ cài đặt file thực thi nhị phân `agents-cli` và đăng ký các kỹ năng chuyên biệt của nó để khởi tạo cấu trúc (**scaffolding**) và đánh giá (**evaluation**) trong môi trường trợ lý lập trình của bạn.

**Lưu ý:** Các kỹ năng sẽ được cài đặt trong thư mục `~/.agents/skills`, thư mục này có thể được nhìn thấy bởi **Antigravity**. Nếu bạn muốn thấy các kỹ năng này trong **Antigravity CLI**, bạn sẽ phải di chuyển chúng vào thư mục `~/.gemini/antigravity-cli/skills` (phạm vi toàn cục - global scope).

Bạn có thể kiểm tra xem các Skill đã được tải vào Antigravity chưa bằng cách hỏi về các kỹ năng hiện có. Phản hồi mẫu sẽ hiển thị các Agent CLI Skills mà chúng ta vừa cài đặt.

#### Hướng dẫn từng bước (Step-by-Step Walkthrough)

Sau khi hoàn tất `uvx google-agents-cli setup`, bạn có thể khởi tạo, tương tác và kiểm thử một AI Agent hoàn toàn trên máy cục bộ.

**Bước 1: Khởi tạo (Scaffold) và Thiết lập dự án Agent mới**Chạy lệnh tạo để khởi tạo một cấu trúc layout chuẩn hóa. sau khi tạo xong, bạn phải cài đặt các thư viện phụ thuộc (**dependencies**) của dự án trước khi thực hiện bất kỳ tác vụ thực thi nào.

```bash
# 1. Tạo một cấu trúc dự án prototype nhẹ nhàng
agents-cli create weather-assistant --prototype --yes

# 2. Di chuyển vào thư mục và cài đặt các dependency ADK cần thiết
cd weather-assistant
agents-cli install
```

_Điều gì diễn ra phía sau:_ Lệnh này tạo ra một không gian làm việc sạch sẽ bao gồm `app/agent.py` (mã nguồn cốt lõi), `pyproject.toml` (metadata của gói) và `agents-cli-manifest.yaml` (file theo dõi dự án).

**Bước 2: Chạy thử truy vấn tại máy cục bộ (Local Test Query**)Thực hiện một lệnh kiểm tra nhanh chóng, trực tiếp từ terminal đối với Agent của bạn. Hãy đảm bảo bạn đã export `GEMINI_API_KEY` trong terminal nếu bạn không sử dụng **ADC (Application Default Credentials)** của Google Cloud.

Sử dụng lệnh sau trong terminal:

```bash
export GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
agents-cli run "How are you?"
```

_Điều gì diễn ra phía sau:_ CLI sẽ khởi tạo vòng đời của **Agent Development Kit (ADK)** hoàn toàn trên bộ nhớ terminal. Nó định tuyến prompt một cách an toàn thông qua thông tin xác thực cục bộ của bạn và ghi lại phản hồi (streaming response) trực tiếp vào dòng lệnh.

**Bước 3: Khởi động Web Playground tương tác**Khởi chạy môi trường Playground dựa trên web được tích hợp sẵn để tương tác trực quan với Agent của bạn.

```bash
agents-cli playground
```

_Điều gì diễn ra phía sau:_ CLI sẽ khởi động một server ADK Web UI, thường có thể truy cập tại `http://localhost:8080` hoặc dự phòng tại `http://127.0.0.1:8000`, đi kèm với tính năng **hot-reloading** (tự động tải lại khi sửa code). Từ giao diện web, chọn `app` trong menu thả xuống "Select an app" ở phía trên và tương tác với Agent trong giao diện trò chuyện ở phía bên phải ứng dụng.
