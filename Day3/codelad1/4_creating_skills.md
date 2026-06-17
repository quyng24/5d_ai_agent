# 4. Tạo Skills

Để tạo một **Skill** trong Antigravity, bạn cần tuân theo cấu trúc thư mục và định dạng file chuẩn. Việc chuẩn hóa này đảm bảo tính **portability** (khả năng di chuyển) và **reliability** (độ tin cậy), đồng thời sử dụng các định dạng quen thuộc như **Markdown** và **YAML** để giúp quá trình phát triển dễ dàng hơn.

## Cấu trúc thư mục mẫu cho một Skill

my-skill/ ├── SKILL.md # File định nghĩa chính ├── scripts/ # \[Tùy chọn\] Python, Bash, hoặc Node scripts │ ├── run.py │ └── util.sh ├── references/ # \[Tùy chọn\] Tài liệu hoặc templates │ └── api-docs.md └── assets/ # \[Tùy chọn\] Static assets (hình ảnh, logo)

## Giải thích

Cấu trúc này giúp **separation of concerns** (tách biệt các mối quan tâm) một cách hiệu quả:

- **Logic** → nằm trong thư mục `scripts/`
- **Instruction** → nằm trong file `SKILL.md`
- **Knowledge** → nằm trong thư mục `references/`

Đây là cách tiếp cận theo chuẩn **software engineering practices** (thực hành kỹ nghệ phần mềm).

## SKILL.md

File `SKILL.md` được xem là **"bộ não"** của Skill. Nó bao gồm:

- **YAML Frontmatter** → phần metadata cấu hình
- **Markdown Body** → phần nội dung mô tả và hướng dẫn

Sự kết hợp này cho phép Skill vừa có tính mô tả (documentation) vừa có khả năng thực thi (execution).

## YAML Frontmatter

Đây là **lớp siêu dữ liệu (metadata layer)**. Đây là phần duy nhất của một **skill** được lập chỉ mục (index) bởi **high-level router** của agent. Khi người dùng gửi một **prompt**, agent sẽ thực hiện **semantic-match** (khớp ngữ nghĩa) giữa prompt đó với các trường mô tả (**description fields**) của tất cả các skill khả dụng.

---

name: database-inspector description: Use this skill when the user asks to query the database, check table schemas, or inspect user data in the local PostgreSQL instance.

---

### Các trường chính (Key Fields):

- **name**: Không bắt buộc. Phải là duy nhất trong phạm vi (scope). Sử dụng chữ thường, cho phép dấu gạch ngang (ví dụ: `postgres-query`, `pr-reviewer`). Nếu không được cung cấp, nó sẽ mặc định lấy theo tên thư mục.
- **description**: Đây là trường bắt buộc và quan trọng nhất. Nó đóng vai trò là "**trigger phrase**" (cụm từ kích hoạt). Mô tả phải đủ chi tiết để **LLM** có thể nhận diện được sự liên quan về mặt ngữ nghĩa. Một mô tả mơ hồ như "Database tools" là không đủ. Một mô tả chính xác như "Executes read-only SQL queries against the local PostgreSQL database to retrieve user or transaction data. Use this for debugging data states" sẽ đảm bảo skill được chọn một cách chính xác.

# Thân bài Markdown (The Markdown Body)

Phần thân (body) chứa các chỉ dẫn. Đây chính là "**prompt engineering**" được lưu trữ (persist) vào một tệp tin. Khi skill được kích hoạt, nội dung này sẽ được nạp vào **context window** của agent.

Phần body nên bao gồm:

- **Goal (Mục tiêu)**: Tuyên bố rõ ràng về những gì skill sẽ đạt được.
- **Instructions (Chỉ dẫn)**: Logic thực hiện theo từng bước.
- **Examples (Ví dụ)**: Các ví dụ **few-shot** về đầu vào (inputs) và đầu ra (outputs) để định hướng hiệu suất của mô hình.
- **Constraints (Ràng buộc)**: Các quy tắc "Không được làm" (ví dụ: "Do not run DELETE queries").

## Example SKILL.md Body:

Database Inspector

Goal To safely query the local database and provide insights on the current data state.

Instructions

- Analyze the user's natural language request to understand the data need.
- Formulate a valid SQL query.
- CRITICAL: Only SELECT statements are allowed.
- Use the script scripts/query_runner.py to execute the SQL.
- Command: python scripts/query_runner.py "SELECT \* FROM..."
- Present the results in a Markdown table.

Constraints

- Never output raw user passwords or API keys.
- If the query returns &gt; 50 rows, summarize the data instead of listing it all.

# Tích hợp Script (Script Integration)

Một trong những tính năng mạnh mẽ nhất của Skills là khả năng ủy thác thực thi cho các **scripts**. Điều này cho phép agent thực hiện các hành động mà một LLM khó hoặc không thể làm trực tiếp (như **binary execution** - thực thi tệp nhị phân, tính toán toán học phức tạp, hoặc tương tác với các hệ thống cũ - **legacy systems**).

Các script được đặt trong thư mục con `scripts/`. File `SKILL.md` sẽ tham chiếu đến chúng bằng đường dẫn tương đối (relative path).
