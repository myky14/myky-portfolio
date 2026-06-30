# Portfolio — Projects Section: Index

Tài liệu này tổng hợp cấu trúc và thứ tự hiển thị cho phần "Projects" trong portfolio.
Mỗi project có 2 file song ngữ (vi/en) với cùng `project_id` để hệ thống switch-language map đúng cặp.

## Cấu trúc thư mục

### Nhóm chính (hiển thị nổi bật trên trang Projects)
```
01-ledger-automation-vi.md / -en.md                    → tier: featured, order: 1
02-bi-data-model-vi.md / -en.md                        → tier: pillar,   order: 2
03-credit-score-classification-vi.md / -en.md          → tier: pillar,   order: 3
04-bestprice-flight-booking-vi.md / -en.md             → tier: pillar,   order: 4
05-bigdata-hadoop-spark-vi.md / -en.md                 → tier: pillar,   order: 5
```

### Nhóm "More" (trang Other Academic Projects — mỗi project vẫn có trang chi tiết riêng đầy đủ storytelling, chỉ khác là không hiển thị nổi bật ở trang chính)
```
06-cosmetics-warehouse-db-vi.md / -en.md               → tier: more, order: 6   (Database Design)
07-siya-sports-booking-vi.md / -en.md                  → tier: more, order: 7   (SIYA — MIS)
08-data-warehouse-beauty-vi.md / -en.md                → tier: more, order: 8   (Data Warehouse)
09-systems-thinking-net-manufacturing-vi.md / -en.md   → tier: more, order: 9   (Systems Thinking)
10-coffee-shop-desktop-vi.md / -en.md                  → tier: more, order: 10  (Desktop App - WinForms)
11-change-management-tiki-vi.md / -en.md               → tier: more, order: 11  (Change Management + Coca-Cola case phụ)
12-customer-service-architecture-vi.md / -en.md        → tier: more, order: 12  (System Architecture)
13-coffee-takeaway-sad-vi.md / -en.md                  → tier: more, order: 13  (System Analysis & Design)
14-archive-ecommerce-vi.md / -en.md                    → tier: more, order: 14  (ARCHIVE — E-commerce C2C)
15-erp-odoo-project-management-vi.md / -en.md          → tier: more, order: 15  (ERP Odoo)
16-archive-social-network-vi.md / -en.md               → tier: more, order: 16  (ARCHIVE — Social Network, không liên quan đến project 14, chỉ trùng tên ý tưởng)
```

Lưu ý: project cá nhân thứ 2 (Mastercard Receipt Follow-up Automation) chưa có file riêng trong batch này — sẽ bổ sung sau nếu cần.

## Quy ước frontmatter (YAML) dùng trong mỗi file

| Field | Ý nghĩa |
|---|---|
| `project_id` | Khóa định danh duy nhất, dùng để map bản vi/en của cùng 1 project |
| `language` | `vi` hoặc `en` |
| `tier` | `featured` (project cá nhân nổi bật) · `pillar` (project trụ cột kỹ năng học ở trường, hiển thị chính) · `more` (project học thuật khác, có trang chi tiết đầy đủ nhưng chỉ hiển thị khi vào trang "Other Academic Projects") |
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
3. Trang overview/listing chính (`/projects`) chỉ hiển thị các project có `tier: featured` hoặc `tier: pillar`, sort theo `order`, với `featured` nổi bật hơn (card lớn hơn hoặc đặt đầu danh sách).
4. Các project có `tier: more` KHÔNG hiển thị trên trang overview chính, mà gom vào một trang riêng "Other Academic Projects" (ví dụ route `/projects/more`), hiển thị dạng danh sách/lưới gọn hơn (card nhỏ hơn, ít ảnh hơn). Khi click vào, vẫn dẫn đến trang chi tiết đầy đủ structure storytelling y như project chính — vì mỗi project `more` cũng có file riêng với cùng cấu trúc heading.
5. Trang Projects Overview nên có 1 link/nút rõ ràng ở cuối trang dẫn đến trang "Other Academic Projects" (ví dụ: "Xem thêm 11 dự án học thuật khác" / "View 11 more academic projects").
6. Cấu trúc nội dung mỗi file luôn theo mạch storytelling cố định — nên giữ nguyên heading hierarchy khi parse sang component:
   - Vấn đề / The problem
   - Vai trò / Role
   - Quá trình / The process
   - Kết quả / Results
   - (một số bài có thêm) Điều tự hào nhất / The proudest moment
   - Bài học / Takeaway
   - (một số bài có thêm) Hạn chế / Limitations
   - Nếu làm lại / If I did it again
   - (riêng file 11-change-management-tiki) có thêm 1 section phụ "Case study phụ: Coca-Cola Crisis Management" ở cuối file, sau dấu `---` — nên render như một khối phụ/collapsible, không phải nội dung chính của project.
7. Project **BOC Allocation Review Agent** (capstone Google AI Agent Intensive) sẽ được bổ sung sau dưới dạng Featured #1 khi hoàn thiện — hiện chưa có file, không tạo placeholder trống để tránh lỗi link chết.
8. Project cá nhân thứ 2 (Mastercard Receipt Follow-up Automation) hiện chưa có file riêng — sẽ bổ sung sau, không cần làm placeholder.
