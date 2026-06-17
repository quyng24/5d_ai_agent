# 5. Authoring Skills

Mục tiêu của phần này là xây dựng các **Skills** tích hợp vào **Antigravity** và lần lượt trình diễn các tính năng khác nhau như **resources**, **scripts**, v.v.

Bạn có thể tải các Skills từ Github repo tại:\
https://github.com/rominirani/antigravity-skills

---

## Cấu hình và tích hợp Skills trong Antigravity

Trước khi tìm hiểu cách mỗi Skill được xây dựng, hãy xem cách chúng ta cấu hình và làm cho chúng khả dụng trong **Antigravity suite of products**. Các thư mục dưới đây áp dụng tại thời điểm phát hành lab này.

### Sử dụng Antigravity hoặc Antigravity CLI

Skills có thể được định nghĩa ở hai phạm vi (**scope**):

- **Global Scope** (`~/.gemini/config/skills/`):
  - Khả dụng trên tất cả sản phẩm Antigravity (Antigravity, Antigravity IDE, Antigravity CLI) và mọi project.
  - Phù hợp cho các tiện ích chung như `"Format JSON"`, `"Generate UUIDs"`, `"Review Code Style"`, hoặc tích hợp với công cụ năng suất cá nhân.

- **Project/Workspace Scope** (`<project-root>/.agents/skills/`):
  - Chỉ khả dụng trong một project cụ thể.
  - Thích hợp cho các script đặc thù của project, ví dụ: triển khai lên môi trường riêng, quản lý database cho ứng dụng đó, hoặc tạo **boilerplate code** cho framework độc quyền.

---

## Cài đặt Skills trong Antigravity hoặc Antigravity CLI

Trong tutorial này, bạn chỉ cần thực hiện các bước sau (hoặc có thể tùy chỉnh theo cách riêng):

**Step 1**: Thực hiện `git clone` repo:\
`https://github.com/rominirani/antigravity-skills`

**Step 2**: Tùy thuộc vào việc bạn dùng Antigravity hay Antigravity CLI, hãy điều hướng vào thư mục:\
`antigravity-skills/skills_tutorial`

**Step 3**: Bạn sẽ thấy một tập hợp các Skills, được đóng gói trong các thư mục riêng. Hãy copy 4 thư mục sau:

- `git-commit-formatter`
- `license-header-adder`
- `database-schema-validator`
- `json-to-pydantic`

vào thư mục **skills** mục tiêu (project scope hoặc global scope).

**Step 4**: Nếu bạn dùng Antigravity hoặc Antigravity CLI, hãy copy chúng vào:\
`<project-root>/.agents/skills/` (project scope). Nếu bạn đã khởi chạy Antigravity, bạn có thể hỏi một câu hỏi đơn giản "Những kỹ năng nào có sẵn?" và nó sẽ trả lời tương tự. Bạn có thể thấy 4 kỹ năng được liệt kê ở đó. Bạn cũng có thể có thêm các kỹ năng khác nếu bạn đã cài đặt chúng trong môi trường của mình.

Tương tự, nếu bạn đang sử dụng Antigravity CLI, bạn có thể nhập lệnh sau /skills và nó sẽ liệt kê 4 kỹ năng.

Bây giờ chúng ta đã biết cách thiết lập các kỹ năng, hãy cùng tìm hiểu từng kỹ năng và cách chúng được xây dựng. Bạn cũng có thể sử dụng các mẫu này để tạo ra các kỹ năng của riêng mình.

---

# Hướng Dẫn Phát Triển Skill Cho AI Agent (Antigravity)

Tài liệu này hướng dẫn cách xây dựng các "Skill" (Kỹ năng) cho AI Agent theo 4 cấp độ tăng dần về độ phức tạp và hiệu quả.

---

## Cấp độ 1: The Basic Router (git-commit-formatter)

**Mô hình: "Hello World" của các Skill.**

Các lập trình viên thường viết commit message rất sơ sài như "wip", "fix bug", "updates". Việc ép tuân thủ chuẩn "Conventional Commits" một cách thủ công thường gây nhàm chán và dễ bị quên. Skill này sẽ biến Agent thành người thực thi các quy tắc này một cách tự động.

### Cấu trúc thư mục

```text
git-commit-formatter/
└── SKILL.md  (Chỉ chứa chỉ dẫn/Instructions)
```

### Nội dung SKILL.md

---

**name**: git-commit-formatter **description**: Định dạng git commit message theo đặc tả Conventional Commits. Sử dụng khi người dùng yêu cầu commit thay đổi hoặc viết commit message.

---

**Git Commit Formatter Skill**

Khi viết một git commit message, bạn BẮT BUỘC phải tuân thủ đặc tả Conventional Commits.

**Định dạng:**`<type>[optional scope]: <description>`

**Các Type được cho phép:**

- **feat**: Một tính năng mới.
- **fix**: Sửa lỗi (bug fix).
- **docs**: Chỉ thay đổi tài liệu.
- **style**: Thay đổi không ảnh hưởng đến ý nghĩa của code (khoảng trắng, định dạng, v.v.).
- **refactor**: Thay đổi code không sửa lỗi cũng không thêm tính năng.
- **perf**: Thay đổi code để cải thiện hiệu năng.
- **test**: Thêm bài test thiếu hoặc sửa các bài test hiện có.
- **chore**: Thay đổi trong quá trình build hoặc các công cụ phụ trợ/thư viện (ví dụ: tạo tài liệu).

**Hướng dẫn (Instructions):**

1. Phân tích các thay đổi để xác định `type` chính.
2. Xác định `scope` nếu có (ví dụ: component hoặc file cụ thể).
3. Viết `description` ngắn gọn ở thể mệnh lệnh (ví dụ: "add feature" thay vì "added feature").
4. Nếu có thay đổi gây phá vỡ tương thích (breaking changes), thêm footer bắt đầu bằng `BREAKING CHANGE:`.

**Ví dụ:**`feat(auth): implement login with google`

---

### Cách chạy ví dụ này trong Antigravity

**Bước 1: Thiết lập một Git Repository thử nghiệm**Prompt: _Create a folder named git_test in the workspace, initialize a git repository inside it, and create an initial file auth.py with def login(): pass. Stage this file and make an initial commit._

**Bước 2: Thay đổi Code**Prompt: _In the git_test folder, modify auth.py to add Google Login functionality._

**Bước 3: Stage và Commit thay đổi**Prompt: _Stage the changes in the git_test folder and commit them. Make sure to format the commit message using the Conventional Commits skill._

**Bước 4: Kiểm tra Git Log**Prompt: _Show me the git log in the git_test folder._

---

## Cấp độ 2: Asset Utilization (license-header-adder)

**Mô hình: "Reference" (Tham chiếu).**

Mọi file mã nguồn trong dự án doanh nghiệp có thể cần một đoạn header bản quyền Apache 2.0 dài 20 dòng. Việc đưa văn bản tĩnh này trực tiếp vào Prompt (hoặc SKILL.md) là lãng phí Token mỗi khi Skill được index, và model có thể "hallucinate" (ảo giác) gây ra lỗi chính tả trong văn bản pháp lý. Tốt nhất là đẩy văn bản tĩnh này vào một file text trong thư mục `resources/`.

### Cấu trúc thư mục

```text
license-header-adder/
├── SKILL.md
└── resources/
   └── HEADER_TEMPLATE.txt  (Văn bản nặng)
```

### Nội dung SKILL.md

---

**name**: license-header-adder **description**: Thêm header giấy phép mã nguồn tiêu chuẩn vào các file code mới. Sử dụng khi tạo các file code mới yêu cầu thuộc tính bản quyền.

---

# License Header Adder Skill

Skill này đảm bảo tất cả các file mã nguồn mới đều có header bản quyền chính xác.

## Hướng dẫn

1. **Đọc Template**: Đầu tiên, đọc nội dung của file template tại `resources/HEADER_TEMPLATE.txt`.
2. **Chèn vào đầu file**: Khi tạo file mới (ví dụ: `.py`, `.java`, `.js`, `.ts`, `.go`), hãy chèn nội dung template vào phía trên cùng của `target_file`.
3. **Điều chỉnh cú pháp Comment**:

- Đối với các ngôn ngữ kiểu C (Java, JS, TS, C++): giữ nguyên khối `/* ... */`.
- Đối với Python, Shell, hoặc YAML: chuyển khối sang sử dụng comment `#`.
- Đối với HTML/XML: sử dụng `<!-- ... -->`.

---

### Cách chạy ví dụ

**Bước 1: Tạo file Python với code mẫu**Prompt: _Create a new file my_script.py with the following python code:_ `def hello(): print("Hello, World!")`

**Bước 2: Thêm License Header**Prompt: _Add the license header to my_script.py._(Agent sẽ đọc `HEADER_TEMPLATE.txt`, chuyển định dạng comment và chèn vào đầu file).

---

## Cấp độ 3: Learning by Example (json-to-pydantic)

**Mô hình: "Few-Shot" (Học qua vài ví dụ).**

Việc chuyển đổi dữ liệu thô (như JSON API) sang code chặt chẽ (như Pydantic models) đòi hỏi nhiều quyết định: Đặt tên class thế nào? Dùng Optional không? snake_case hay camelCase? Viết ra 50 quy tắc bằng tiếng Anh rất dài dòng và dễ sai sót. LLM là các engine khớp mẫu (pattern-matching), vì vậy cung cấp một ví dụ "vàng" (Input -&gt; Output) sẽ hiệu quả hơn nhiều so với chỉ dẫn bằng lời.

### Cấu trúc thư mục

```text
json-to-pydantic/
├── SKILL.md
└── examples/
   ├── input_data.json   (Trạng thái trước)
   └── output_model.py   (Trạng thái sau)
```

### Nội dung SKILL.md

---

**name**: json-to-pydantic **description**: Chuyển đổi các đoạn dữ liệu JSON thành các data model Pydantic trong Python.

---

# JSON to Pydantic Skill

Skill này giúp chuyển đổi JSON thô hoặc phản hồi API thành các class Python có cấu trúc, định kiểu mạnh bằng Pydantic.

**Hướng dẫn:**

1. **Phân tích Input**: Xem xét đối tượng JSON người dùng cung cấp.
2. **Suy luận kiểu dữ liệu (Infer Types)**:
   - `string` -&gt; `str`, `number` -&gt; `int`/`float`, `boolean` -&gt; `bool`, `array` -&gt; `List[Type]`, `null` -&gt; `Optional[Type]`.
   - Nested Objects (Đối tượng lồng nhau) -&gt; Tạo sub-class riêng.
3. **Làm theo ví dụ**: Kiểm tra thư mục `examples/` để biết cách cấu trúc code đầu ra. Chú ý cách các dictionary lồng nhau như `preferences` được tách thành class riêng.

**Quy tắc Style:**

- Sử dụng `PascalCase` cho tên class.
- Sử dụng type hints từ module `typing`.
- Nếu một field có thể thiếu hoặc null, đặt mặc định là `None`.

---

### Cách chạy ví dụ

**Bước 1: Tạo file JSON mẫu**Prompt: _Create a new file product.json with the following JSON:_ `{"product": "Widget", "cost": 10.99, "stock": null}`

**Bước 2: Chuyển đổi sang Pydantic Model**Prompt: _Convert the JSON in product.json to a Pydantic model and save it to product_model.py._

---

## Cấp độ 4: Procedural Logic (database-schema-validator)

**Mô hình: "Tool Use" (Sử dụng công cụ).**

Nếu bạn hỏi LLM "Schema này có an toàn không?", nó có thể trả lời là "có" ngay cả khi thiếu Primary Key, đơn giản vì cú pháp SQL trông có vẻ đúng. Để đảm bảo tính chính xác tuyệt đối, chúng ta ủy thác việc kiểm tra này cho một Script thực thi (deterministic script). Skill này sẽ hướng dẫn Agent chạy một script Python để trả về kết quả Đúng/Sai chuẩn xác.

### Cấu trúc thư mục

```text
database-schema-validator/
├── SKILL.md
└── scripts/
   └── validate_schema.py  (Trình kiểm tra)
```

### Nội dung SKILL.md

---

**name**: database-schema-validator **description**: Kiểm tra các file SQL schema để đảm bảo tuân thủ các chính sách bảo mật và đặt tên nội bộ.

---

# Database Schema Validator Skill

Skill này đảm bảo tất cả các file SQL người dùng cung cấp tuân thủ các tiêu chuẩn database nghiêm ngặt.

**Các chính sách được thực thi:**

1. **An toàn (Safety)**: Không được có câu lệnh `DROP TABLE`.
2. **Đặt tên (Naming)**: Tất cả các bảng phải dùng `snake_case`.
3. **Cấu trúc (Structure)**: Mọi bảng phải có cột `id` làm PRIMARY KEY.

**Hướng dẫn:**

1. **Không tự đọc file để kiểm tra lỗi**: Các quy tắc rất phức tạp và dễ bị bỏ sót bằng mắt thường.
2. **Chạy Script Validation**: Sử dụng công cụ `run_command` để thực thi script python trong thư mục `scripts/` đối với file của người dùng: `python scripts/validate_schema.py <path_to_user_file>`
3. **Giải thích kết quả**:
   - Nếu script trả về **exit code 0**: Thông báo schema hợp lệ.
   - Nếu script trả về **exit code 1**: Báo cáo các thông báo lỗi cụ thể từ script và gợi ý cách sửa.

---

### Nội dung validate_schema.py

```python
import sys
import re

def validate_schema(filename):
    try:
        with open(filename, 'r') as f:
            content = f.read()

        errors = []
        if re.search(r'DROP TABLE', content, re.IGNORECASE):
            errors.append("ERROR: 'DROP TABLE' statements are forbidden.")

        table_defs = re.finditer(r'CREATE TABLE\s+(?P<name>\w+)\s*\((?P<body>.*?)\);', content, re.DOTALL | re.IGNORECASE)

        for match in table_defs:
            table_name = match.group('name')
            body = match.group('body')
            if not re.match(r'^[a-z][a-z0-9_]*$', table_name):
                errors.append(f"ERROR: Table '{table_name}' must be snake_case.")
            if not re.search(r'\bid\b.*PRIMARY KEY', body, re.IGNORECASE):
                errors.append(f"ERROR: Table '{table_name}' is missing a primary key named 'id'.")

        if errors:
            for err in errors: print(err)
            sys.exit(1)
        else:
            print("Schema validation passed.")
            sys.exit(0)
    except FileNotFoundError:
        print(f"Error: File '{filename}' not found.")
        sys.exit(1)

if __name__ == "__main__":
    validate_schema(sys.argv[1])
```

### Cách chạy ví dụ

**Bước 1: Tạo file SQL lỗi**Prompt: _Create a new file bad_schema.sql with the following SQL (bao gồm DROP TABLE, camelCase table name, và thiếu primary key)._

**Bước 2: Kiểm tra Schema**Prompt: _Validate bad_schema.sql using the database-schema-validator skill._

**Bước 3: Xác nhận kết quả**Agent sẽ chạy script, nhận kết quả lỗi từ terminal và hiển thị các gợi ý sửa lỗi (ví dụ: Xóa lệnh DROP TABLE, đổi tên thành `user_profile`, thêm cột `id`).
