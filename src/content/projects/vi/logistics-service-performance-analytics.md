---
project_id: logistics-service-performance-analytics
language: vi
tier: featured
order: 0
title: "Phân tích Hiệu suất Dịch vụ Logistics"
subtitle: "Điều tra delay, chất lượng dịch vụ và tác động khách hàng trên 10.324 bản ghi shipment"
tags: ["Power BI", "Power Query", "Excel", "Access SQL", "Data Modeling", "Business Analytics", "Logistics", "Operations", "Customer Experience", "Documentation"]
github: "https://github.com/myky14/logistics-service-performance-analytics"
course: "Dự án cá nhân"
status: "Completed"
seo:
  title: "Phân tích Hiệu suất Dịch vụ Logistics - Ky Nguyen"
  description: "Case study portfolio phân tích 10.324 bản ghi shipment bằng Excel, Power Query, Access SQL, Power BI và DAX để điều tra hiệu suất dịch vụ, nguyên nhân delay và trải nghiệm khách hàng."
  keywords: ["Power BI", "Power Query", "Excel", "Access SQL", "Data Modeling", "Business Analytics", "Logistics", "Operations", "Customer Experience"]
---

## Vấn đề: chất lượng dịch vụ bị ẩn trong dữ liệu shipment, delay, chi phí và trải nghiệm khách hàng

Trong logistics, chất lượng dịch vụ hiếm khi nằm gọn trong một chỉ số duy nhất. Một shipment có thể giao trễ, thiếu thông tin proof-of-delivery đúng hạn, gắn với incident, bị ảnh hưởng bởi bottleneck ở gateway, hoặc có dữ liệu chi phí chưa được ghi nhận đầy đủ. Mỗi tín hiệu chỉ kể một phần câu chuyện, trong khi đội vận hành cần hiểu các tín hiệu đó liên kết với nhau như thế nào trước khi quyết định nên ưu tiên hành động ở đâu.

Dự án này mô phỏng công việc của một Service Quality Analyst trong bối cảnh logistics quốc tế. Điểm bắt đầu là dữ liệu shipment thô, sau đó được chuyển thành một workflow phân tích để review hiệu suất dịch vụ, pattern delay, bottleneck vận hành và các tín hiệu liên quan đến trải nghiệm khách hàng.

Câu hỏi trung tâm của dự án:

**Làm thế nào để một đội vận hành xác định các driver chính của shipment delay và ưu tiên hành động nhằm cải thiện chất lượng dịch vụ và mức độ hài lòng của khách hàng?**

Mục tiêu không phải là tạo một dashboard chỉ để hiển thị KPI logistics, mà là xây dựng một luồng phân tích có bằng chứng: đánh giá chất lượng dữ liệu, kiểm tra pattern bằng SQL, mô hình hóa các bảng phân tích, thiết kế các trang Power BI theo câu hỏi nghiệp vụ, rồi chuyển kết quả thành khuyến nghị thực tế kèm giới hạn rõ ràng.

## Vai trò: solo analyst, từ chuẩn bị dữ liệu thô đến khuyến nghị kinh doanh

Đây là case study portfolio cá nhân, thực hiện end to end với vai trò solo analyst, bao trọn công việc của một Data Analyst, Service Quality Analyst và Business Analytics practitioner:

- Chuẩn bị dữ liệu bằng Excel và Power Query
- Reframe dữ liệu shipment thô thành năm bảng phân tích: shipments, SLA targets, checkpoints, incidents và CSI scores
- Dùng Microsoft Access và Access SQL để điều tra dữ liệu trước khi xây dashboard Power BI
- Viết chín truy vấn Access SQL để kiểm tra pattern, giả định và các tín hiệu chất lượng dịch vụ
- Thiết kế data model phục vụ phân tích trên Power BI
- Xây dựng DAX measures cho các KPI vận hành như On-Time Rate, Delay Rate, CSI Score, Cost Capture Rate và POD Timeliness
- Tạo bốn trang dashboard Power BI xoay quanh executive review, bottleneck, root cause analysis, customer impact, operational priorities và data quality
- Viết khuyến nghị kinh doanh cho các nhóm vấn đề: gateway operations, data entry, POD timeliness, cost visibility và KPI governance
- Tài liệu hóa giả định và giới hạn dữ liệu để case study không claim vượt quá phạm vi của dataset portfolio

## Quá trình: điều tra trước khi trực quan hóa

Quyết định quan trọng nhất trong project là điều tra trước khi trực quan hóa. Một dashboard logistics có thể trông rất thuyết phục ngay cả khi quan hệ dữ liệu phía sau chưa đủ mạnh, nên Power BI được xem là lớp truyền đạt cuối cùng, không phải điểm bắt đầu.

Giai đoạn đầu tiên là chuẩn bị dữ liệu. Dataset portfolio được mô phỏng và reframe từ một public supply chain dataset, sau đó tổ chức thành một bối cảnh phân tích chất lượng dịch vụ logistics với 10.324 bản ghi shipment. Power Query được dùng để định hình dữ liệu thành các bảng sẵn sàng cho phân tích, trong khi phần enrichment tạo ra các góc nhìn riêng cho SLA targets, checkpoints, incidents và CSI scores. Việc tách này quan trọng vì delay performance, sự kiện vận hành, khả năng ghi nhận chi phí và tín hiệu khách hàng không nên bị gom thành một bảng phẳng nếu mục tiêu là chẩn đoán chất lượng dịch vụ.

Giai đoạn thứ hai là đánh giá chất lượng dữ liệu: kiểm tra những vấn đề có thể ảnh hưởng đến cách diễn giải — trường vận hành bị thiếu hoặc chưa đầy đủ, khoảng trống trong cost capture, độ đúng hạn của proof-of-delivery, và các field hữu ích cho phân tích nhưng chỉ nên được xem là proxy thay vì sự thật vận hành trực tiếp. Ví dụ, `Origin_Facility` được giữ như một proxy field, không được mô tả như mạng lưới facility thật.

Giai đoạn thứ ba là điều tra bằng SQL trong Microsoft Access. Chín truy vấn Access SQL được dùng để kiểm tra các bảng đã chuẩn bị trước khi đưa vào Power BI — xác nhận delay tập trung ở đâu, những thuộc tính shipment nào thường đi cùng hiệu suất dịch vụ yếu hơn, cost visibility có đủ để diễn giải tài chính không, và incident hoặc checkpoint signal có thể được kết nối với outcome phía khách hàng như thế nào.

Chỉ sau bước đó mới chuyển sang Power BI. Data model được xây quanh năm bảng phân tích thay vì một file spreadsheet duy nhất, và các DAX measures được định nghĩa cho những KPI cốt lõi: On-Time Rate, Delay Rate, CSI Score, Cost Capture Rate và POD Timeliness. Các trang report được sắp theo luồng từ tổng quan đến chẩn đoán:

- **Executive Overview** cho góc nhìn tổng quan về hiệu suất dịch vụ qua các KPI cốt lõi — giúp nhanh chóng nhận ra chất lượng dịch vụ đang ổn định hay có khu vực cần chú ý.
- **Operational Bottlenecks** tập trung vào nơi delay và vấn đề dịch vụ có xu hướng tập trung, ví dụ hoạt động liên quan đến gateway hoặc nhóm shipment có timeliness yếu hơn.
- **Root Cause Analysis & Customer Impact** kết nối tín hiệu vận hành với chỉ báo phía khách hàng — không claim quan hệ nhân quả đã được chứng minh — để người review thấy nơi hiệu suất vận hành yếu có thể đi cùng tín hiệu trải nghiệm khách hàng thấp hơn.
- **Operational Priorities & Data Quality** chuyển phân tích thành hỗ trợ ra quyết định, tóm tắt các nhóm khuyến nghị trong khi vẫn giữ caveat về data quality ở vị trí dễ thấy, đặc biệt với cost capture và POD timeliness.

## Kết quả trên bộ dữ liệu portfolio

Trên phiên bản portfolio đã hoàn thành, dự án tạo ra:

- 10.324 bản ghi shipment được chuẩn bị cho phân tích hiệu suất dịch vụ
- Năm bảng phân tích: shipments, SLA targets, checkpoints, incidents và CSI scores
- Chín truy vấn Access SQL dùng trước giai đoạn phát triển dashboard
- Bốn trang dashboard Power BI
- Bộ KPI gồm On-Time Rate, Delay Rate, CSI Score, Cost Capture Rate và POD Timeliness
- Các nhóm khuyến nghị kinh doanh cho gateway operations, data entry, POD timeliness, cost visibility và KPI governance

Các kết quả này mô tả dataset portfolio và workflow phân tích. Chúng không nên được hiểu là chỉ số hiệu suất đã được xác minh từ một công ty logistics thật, hay bằng chứng về cải thiện vận hành sau triển khai.

## Biggest takeaway: dashboard là lớp cuối cùng, không phải điểm bắt đầu

Điểm mạnh nhất của project là quyết định xem dashboard chỉ là một lớp của phân tích. Phần việc thật sự nằm ở trước khi có visual: xác định mỗi bảng đại diện cho điều gì, field nào đủ mạnh để diễn giải, field nào cần caveat, và làm thế nào để tách bằng chứng khỏi giả định.

SQL chính là nơi kỷ luật đó thật sự được thực thi. Power BI rất tốt trong việc tổng hợp pattern, nhưng chín truy vấn Access SQL buộc quá trình kiểm tra dữ liệu diễn ra chậm hơn và có chủ đích hơn trước đó — một checkpoint xác nhận các câu hỏi dashboard xuất phát từ dataset, thay vì bị áp từ bên ngoài lên dữ liệu. Kỷ luật đó cũng định hình cách các KPI được mô hình hóa: on-time delivery, delay rate, POD timeliness, cost capture, incidents và CSI score không phải là các metric có thể thay thế cho nhau — xem chúng như những tín hiệu riêng biệt nhưng có liên kết, thay vì gộp thành một điểm số duy nhất, giúp report có giá trị hơn một trang KPI đơn lẻ.

Kỷ luật đó cũng chi phối cách viết khuyến nghị ở phần cuối. Vì dataset được mô phỏng và enrich cho case study, sẽ rất dễ overclaim về customer satisfaction hay business impact — nên các khuyến nghị được cố ý viết như hướng phân tích cần review, không phải quyết định vận hành cuối cùng. Phiên bản mạnh hơn của project này là phiên bản minh bạch hơn: nó chứng minh một workflow phân tích, không phải một chuyển đổi production.

## Hạn chế

- Dataset được mô phỏng và reframe từ một public supply chain dataset, không phải dữ liệu của công ty logistics thật
- Checkpoints, incidents và CSI Score là các enrichment deterministic được tạo cho case study
- `Origin_Facility` là proxy field, không phải facility vận hành đã được xác minh
- CSI Score không nên được diễn giải như phản hồi khách hàng thật
- Các khuyến nghị là hướng phân tích và cần được kiểm chứng bằng dữ liệu vận hành thật trước khi triển khai
- Project không claim production deployment hoặc tác động kinh doanh đã đo lường

## Nếu làm lại

- Validate data model với stakeholder vận hành logistics thật
- Thay các enrichment deterministic bằng dữ liệu checkpoint, incident, customer feedback và cost record thật
- Bổ sung data dictionary và lineage note rõ ràng cho từng bảng phân tích
- Mở rộng lớp SQL investigation thành một bộ validation script có thể chạy lại
- Thêm sensitivity check để xem khuyến nghị thay đổi như thế nào khi bỏ proxy field hoặc enriched score
- Xây walkthrough ngắn giải thích cách đội vận hành nên đi từ tín hiệu trên dashboard đến hành động điều tra
