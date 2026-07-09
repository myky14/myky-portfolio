---
project_id: logistics-service-performance-analytics
language: vi
tier: featured
order: 0
title: "Phân tích Hiệu suất Dịch vụ Logistics"
subtitle: "Điều tra delay, chất lượng dịch vụ và tác động khách hàng trên 10.324 bản ghi shipment"
tags: ["Power BI", "Power Query", "Excel", "Access SQL", "Data Modeling", "Business Analytics", "Logistics", "Operations", "Customer Experience", "Documentation"]
github: "https://myky14/logistics-service-performance-analytics"
course: "Dự án cá nhân"
status: "Completed"
seo:
  title: "Phân tích Hiệu suất Dịch vụ Logistics - Ky Nguyen"
  description: "Case study portfolio phân tích 10.324 bản ghi shipment bằng Excel, Power Query, Access SQL, Power BI và DAX để điều tra hiệu suất dịch vụ, nguyên nhân delay và trải nghiệm khách hàng."
  keywords: ["Power BI", "Power Query", "Excel", "Access SQL", "Data Modeling", "Business Analytics", "Logistics", "Operations", "Customer Experience"]
---

## Vấn đề: chất lượng dịch vụ bị ẩn trong dữ liệu shipment, delay, chi phí và trải nghiệm khách hàng

Trong logistics, chất lượng dịch vụ hiếm khi nằm gọn trong một chỉ số duy nhất. Một shipment có thể giao trễ, thiếu thông tin proof-of-delivery đúng hạn, gắn với incident, bị ảnh hưởng bởi bottleneck ở gateway, hoặc có dữ liệu chi phí chưa được ghi nhận đầy đủ. Mỗi tín hiệu chỉ kể một phần câu chuyện, trong khi đội ngũ vận hành cần hiểu các tín hiệu đó liên kết với nhau như thế nào trước khi quyết định nên ưu tiên hành động ở đâu.

Dự án này mô phỏng công việc của một Service Quality Analyst trong bối cảnh logistics quốc tế. Điểm bắt đầu là dữ liệu shipment thô, sau đó được chuyển thành một workflow phân tích để review hiệu suất dịch vụ, pattern delay, bottleneck vận hành và các tín hiệu liên quan đến trải nghiệm khách hàng.

Câu hỏi trung tâm của dự án là:

**Làm thế nào để một đội vận hành xác định các driver chính của shipment delay và ưu tiên hành động nhằm cải thiện chất lượng dịch vụ và mức độ hài lòng của khách hàng?**

Mục tiêu không phải là tạo một dashboard chỉ để hiển thị KPI logistics. Mục tiêu là xây dựng một luồng phân tích có bằng chứng: đánh giá chất lượng dữ liệu, kiểm tra pattern bằng SQL, mô hình hóa các bảng phân tích, thiết kế các trang Power BI theo câu hỏi nghiệp vụ, rồi chuyển kết quả thành khuyến nghị thực tế kèm giới hạn rõ ràng.

## Vai trò: solo analyst, từ chuẩn bị dữ liệu thô đến khuyến nghị kinh doanh

Đây là case study portfolio cá nhân, được thực hiện end to end với vai trò solo analyst. Tôi xử lý dự án theo hướng Data Analyst, Service Quality Analyst và Business Analytics:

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

Quyết định quan trọng nhất trong project là điều tra trước khi trực quan hóa. Một dashboard logistics có thể trông rất thuyết phục ngay cả khi quan hệ dữ liệu phía sau chưa đủ mạnh, nên tôi xem Power BI là lớp truyền đạt cuối cùng, không phải điểm bắt đầu.

Giai đoạn đầu tiên là chuẩn bị dữ liệu. Dataset portfolio được mô phỏng và reframe từ một public supply chain dataset, sau đó được tổ chức thành một bối cảnh phân tích chất lượng dịch vụ logistics với 10.324 bản ghi shipment. Power Query được dùng để định hình dữ liệu thành các bảng sẵn sàng cho phân tích, trong khi phần enrichment tạo ra các góc nhìn riêng cho SLA targets, checkpoints, incidents và CSI scores. Việc tách này quan trọng vì delay performance, sự kiện vận hành, khả năng ghi nhận chi phí và tín hiệu khách hàng không nên bị gom thành một bảng phẳng nếu mục tiêu là chẩn đoán chất lượng dịch vụ.

Giai đoạn thứ hai là đánh giá chất lượng dữ liệu. Trước khi viết measure cho dashboard, tôi kiểm tra những vấn đề có thể ảnh hưởng đến cách diễn giải: trường vận hành bị thiếu hoặc chưa đầy đủ, khoảng trống trong cost capture, độ đúng hạn của proof-of-delivery, và các field hữu ích cho phân tích nhưng chỉ nên được xem là proxy thay vì sự thật vận hành trực tiếp. Ví dụ, `Origin_Facility` được giữ như một proxy field, không được mô tả như mạng lưới facility thật.

Giai đoạn thứ ba là điều tra bằng SQL trong Microsoft Access. Tôi dùng chín truy vấn Access SQL để kiểm tra các bảng đã chuẩn bị trước khi đưa vào Power BI. Bước này giúp xác nhận dữ liệu có đủ cơ sở cho các hướng phân tích hay không: delay tập trung ở đâu, những thuộc tính shipment nào thường đi cùng hiệu suất dịch vụ yếu hơn, cost visibility có đủ để diễn giải tài chính không, và incident hoặc checkpoint signal có thể được kết nối với outcome phía khách hàng như thế nào.

Chỉ sau bước đó tôi mới chuyển sang Power BI. Data model được thiết kế quanh năm bảng phân tích thay vì một file spreadsheet duy nhất. Các DAX measures được xây dựng cho những KPI cốt lõi: On-Time Rate, Delay Rate, CSI Score, Cost Capture Rate và POD Timeliness. Các trang report được sắp theo luồng từ tổng quan đến chẩn đoán: đầu tiên là hiệu suất dịch vụ, sau đó là bottleneck, tiếp theo là root cause và customer impact, cuối cùng là operational priorities kèm caveat về data quality.

## Dashboard trả lời điều gì

Dashboard được tổ chức thành bốn trang, mỗi trang trả lời một nhóm câu hỏi vận hành khác nhau.

**Executive Overview** cung cấp góc nhìn tổng quan về hiệu suất dịch vụ thông qua các KPI như On-Time Rate, Delay Rate, CSI Score, Cost Capture Rate và POD Timeliness. Trang này giúp người xem nhanh chóng hiểu chất lượng dịch vụ đang ổn định hay có khu vực hiệu suất cần chú ý.

**Operational Bottlenecks** tập trung vào nơi delay và vấn đề dịch vụ có xu hướng tập trung. Thay vì xem delay như một kết quả chung chung, trang này giúp soi các phân đoạn vận hành có thể cần review sâu hơn, ví dụ hoạt động liên quan đến gateway hoặc nhóm shipment có timeliness yếu hơn.

**Root Cause Analysis & Customer Impact** kết nối tín hiệu vận hành với chỉ báo phía khách hàng. Trang này không claim quan hệ nhân quả đã được chứng minh, nhưng giúp so sánh delay, incident, checkpoint và CSI pattern để người review thấy nơi hiệu suất vận hành yếu có thể đi cùng tín hiệu trải nghiệm khách hàng thấp hơn.

**Operational Priorities & Data Quality** chuyển phân tích thành hỗ trợ ra quyết định. Trang này tóm tắt các nhóm khuyến nghị, đồng thời giữ data quality ở vị trí dễ thấy, đặc biệt với cost capture, POD timeliness và những field cần được kiểm chứng bằng dữ liệu vận hành thật trước khi hành động.

## Kết quả trên bộ dữ liệu portfolio

Trên phiên bản portfolio đã hoàn thành, dự án tạo ra:

- 10.324 bản ghi shipment được chuẩn bị cho phân tích hiệu suất dịch vụ
- Năm bảng phân tích: shipments, SLA targets, checkpoints, incidents và CSI scores
- Chín truy vấn Access SQL dùng trước giai đoạn phát triển dashboard
- Bốn trang dashboard Power BI
- Bộ KPI gồm On-Time Rate, Delay Rate, CSI Score, Cost Capture Rate và POD Timeliness
- Các nhóm khuyến nghị kinh doanh cho gateway operations, data entry, POD timeliness, cost visibility và KPI governance

Các kết quả này mô tả dataset portfolio và workflow phân tích. Chúng không nên được hiểu là chỉ số hiệu suất đã được xác minh từ một công ty logistics thật, hay bằng chứng về cải thiện vận hành sau triển khai.

## Reflection về phân tích: điều gì khiến project này không chỉ là một dashboard

Điểm mạnh nhất của project là quyết định xem dashboard chỉ là một lớp của phân tích. Phần phân tích thật sự diễn ra trước khi có visual: xác định mỗi bảng đại diện cho điều gì, field nào đủ mạnh để diễn giải, field nào cần caveat, và làm thế nào để tách bằng chứng khỏi giả định.

**Về SQL validation trước Power BI.** Power BI rất tốt trong việc tổng hợp pattern, nhưng SQL buộc quá trình kiểm tra dữ liệu diễn ra chậm hơn và có chủ đích hơn. Chín truy vấn Access SQL đóng vai trò như checkpoint giữa chuẩn bị dữ liệu và trực quan hóa. Chúng giúp xác nhận rằng các câu hỏi dashboard xuất phát từ dataset, thay vì bị áp từ bên ngoài lên dữ liệu.

**Về việc mô hình hóa chất lượng dịch vụ như các tín hiệu liên kết.** On-time delivery, delay rate, POD timeliness, cost capture, incidents và CSI score không phải là các metric có thể thay thế cho nhau. Chúng mô tả những phần khác nhau của trải nghiệm dịch vụ. Việc mô hình hóa chúng như các tín hiệu riêng biệt nhưng có liên kết giúp report có giá trị hơn một trang KPI đơn lẻ.

**Về viết khuyến nghị.** Các khuyến nghị được cố ý viết như hướng phân tích, không phải quyết định vận hành cuối cùng. Gateway operations, data entry, POD timeliness, cost visibility và KPI governance là những khu vực mà bằng chứng gợi ý nên được review. Tuy vậy, chúng vẫn cần được kiểm chứng với đội vận hành thật, process owner và dữ liệu thực tế trước khi triển khai.

**Về storytelling trung thực trong portfolio.** Vì dataset được mô phỏng và enrich cho case study, phần viết cần rất cẩn thận. Rất dễ overclaim về customer satisfaction hoặc business impact, nhưng điều đó sẽ làm phân tích kém đáng tin hơn. Phiên bản mạnh hơn là phiên bản minh bạch: project này chứng minh workflow phân tích, không claim một chuyển đổi production.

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
