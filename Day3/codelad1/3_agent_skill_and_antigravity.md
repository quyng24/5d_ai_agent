# 3. Agent Skills và Antigravity

Trong hệ sinh thái **Antigravity**, các **Skill** đóng vai trò là những module huấn luyện chuyên dụng (specialized training modules), giúp thu hẹp khoảng cách giữa các mô hình tổng quát (**generalist models**) và ngữ cảnh cụ thể của bạn. Chúng cho phép **Agent** "trang bị" một bộ chỉ dẫn và giao thức thực thi (**execution protocols**) đã được định nghĩa sẵn — chẳng hạn như các tiêu chuẩn di chuyển cơ sở dữ liệu (**database migration standards**) hoặc kiểm tra bảo mật — chỉ khi có yêu cầu tác vụ liên quan. Bằng cách tải động (**dynamically loading**) các giao thức thực thi này, Skill biến AI từ một lập trình viên thông thường thành một chuyên gia tuân thủ nghiêm ngặt các quy chuẩn tối ưu (**codified best practices**) và tiêu chuẩn an toàn của tổ chức.

## Skill trong Antigravity là gì?

Trong ngữ cảnh của Google Antigravity, một **Skill** là một gói phần mềm dựa trên thư mục (**directory-based package**) bao gồm một tệp định nghĩa (`SKILL.md`) và các tài sản hỗ trợ tùy chọn khác (scripts, tài liệu tham khảo, templates).

Đây là một cơ chế để **mở rộng khả năng theo nhu cầu** (on-demand capability extension).

- **On-Demand (Theo nhu cầu):** Khác với **System Prompt** (luôn được tải sẵn), một Skill chỉ được đưa vào **context window** của Agent khi Agent xác định rằng nó có liên quan đến yêu cầu hiện tại của người dùng. Điều này giúp tối ưu hóa cửa sổ ngữ cảnh và ngăn Agent bị xao nhãng bởi các chỉ dẫn không liên quan. Trong các dự án lớn với hàng tá công cụ, việc tải có chọn lọc này là yếu tố then chốt cho hiệu suất và độ chính xác của lập luận (**reasoning accuracy**).
- **Capability Extension (Mở rộng khả năng):** Skill không chỉ dừng lại ở việc đưa ra chỉ dẫn; chúng có thể thực thi. Bằng cách đóng gói các script Python hoặc Bash, một Skill có thể cung cấp cho Agent khả năng thực hiện các hành động phức tạp, nhiều bước trên máy cục bộ hoặc mạng bên ngoài mà người dùng không cần chạy lệnh thủ công. Điều này biến Agent từ một bộ tạo văn bản (**text generator**) thành một thực thể sử dụng công cụ (**tool user**).

## Skills so với Hệ sinh thái (Tools, Rules và Workflows)

Trong khi **Model Context Protocol (MCP)** đóng vai trò là "đôi tay" của Agent — cung cấp các kết nối bền vững, hạng nặng (**heavy-duty, persistent connections**) tới các hệ thống bên ngoài như GitHub hoặc PostgreSQL — thì **Skills** đóng vai trò là "bộ não" điều khiển chúng.

**MCP** xử lý cơ sở hạ tầng có lưu trạng thái (**stateful infrastructure**), trong khi **Skills** là các định nghĩa tác vụ nhẹ và tạm thời (**lightweight, ephemeral task definitions**) đóng gói phương pháp luận để sử dụng các công cụ đó. Cách tiếp cận **serverless** này cho phép Agent thực hiện các tác vụ phát sinh (**ad-hoc tasks**) như tạo changelog hoặc thực hiện migration mà không tốn chi phí vận hành (**operational overhead**) để duy trì các tiến trình liên tục; nó chỉ tải ngữ cảnh khi tác vụ đang hoạt động và giải phóng ngay sau đó.

Các Skill được kích hoạt bởi Agent (**agent-triggered**): mô hình sẽ tự động phát hiện ý định của người dùng và linh hoạt trang bị chuyên môn cụ thể theo yêu cầu. Kiến trúc này cho phép tính hợp thành (**composability**) mạnh mẽ; ví dụ, một **Rule** toàn cục có thể bắt buộc sử dụng Skill "Safe-Migration" khi có thay đổi về cơ sở dữ liệu, hoặc một **Workflow** duy nhất có thể điều phối (**orchestrate**) nhiều Skill để xây dựng một luồng triển khai (**deployment pipeline**) mạnh mẽ.
