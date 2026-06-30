# Portfolio — Projects Section: Index

Tài liệu này tổng hợp cấu trúc và thứ tự hiển thị cho phần "Projects" trong portfolio.
Mỗi project có 2 file song ngữ (vi/en) với cùng `project_id` để hệ thống switch-language map đúng cặp.

## Cấu trúc thư mục

```
01-ledger-automation-vi.md / -en.md          → tier: featured, order: 1
02-bi-data-model-vi.md / -en.md              → tier: pillar,   order: 2
03-credit-score-classification-vi.md / -en.md → tier: pillar,  order: 3
04-bestprice-flight-booking-vi.md / -en.md   → tier: pillar,   order: 4
05-bigdata-hadoop-spark-vi.md / -en.md       → tier: pillar,   order: 5
```

## Quy ước frontmatter (YAML) dùng trong mỗi file

| Field | Ý nghĩa |
|---|---|
| `project_id` | Khóa định danh duy nhất, dùng để map bản vi/en của cùng 1 project |
| `language` | `vi` hoặc `en` |
| `tier` | `featured` (project cá nhân nổi bật) hoặc `pillar` (project trụ cột kỹ năng học ở trường) |
| `order` | Thứ tự hiển thị trên trang Projects overview |
| `title`, `subtitle` | Tên hiển thị + tagline ngắn |
| `tags` | Danh sách kỹ năng/công nghệ, dùng làm filter hoặc badge |
| `github` | (nếu có) link repo |
| `course` | (chỉ có ở pillar) tên môn học + học kỳ |
| `score` | (chỉ có ở pillar) điểm số đồ án |
| `team_size` | Số thành viên nhóm |
| `status` | (chỉ có ở featured) trạng thái phát triển project cá nhân |
| `role_highlight` | (optional) vai trò đặc biệt, ví dụ "Team Leader" |

## Lưu ý quan trọng khi build trang

1. **Không gộp 2 ngôn ngữ vào 1 file** — giữ tách biệt để tránh lỗi khi switch language, và để dễ chỉnh sửa từng bản riêng.
2. Mỗi trang project nên có nút "View on GitHub" nếu `github` có giá trị trong frontmatter.
3. Trang overview/listing nên sort theo `order`, và hiển thị `tier: featured` ở vị trí nổi bật hơn (card lớn hơn hoặc đặt đầu danh sách) so với `tier: pillar`.
4. Cấu trúc nội dung mỗi file luôn theo mạch storytelling cố định — nên giữ nguyên heading hierarchy khi parse sang component:
   - Vấn đề / The problem
   - Vai trò / Role
   - Quá trình / The process
   - Kết quả / Results
   - Bài học / Takeaway
   - (một số bài có thêm) Hạn chế / Limitations
   - Nếu làm lại / If I did it again
5. Project **BOC Allocation Review Agent** (capstone Google AI Agent Intensive) sẽ được bổ sung sau dưới dạng Featured #1 khi hoàn thiện — hiện chưa có file, không tạo placeholder trống để tránh lỗi link chết.
6. 11 project còn lại (Database Design, Data Warehouse, SIYA, Coffee Management, Systems Thinking, ERP Odoo, ARCHIVE E-commerce, ARCHIVE Social Network, Change Management Tiki, Mastercard Receipt Follow-up, Coca-Cola Case Study) sẽ được viết riêng thành 1 trang "Other Academic Projects" dạng bảng — chưa nằm trong batch này.
