import streamlitHome from '../assets/projects/ledger-automation/streamlit-home.png';
import uploadArea from '../assets/projects/ledger-automation/upload-area.png';
import workflow from '../assets/projects/ledger-automation/workflow.png';
import vendorReview from '../assets/projects/ledger-automation/vendor-review.png';
import employeeReview from '../assets/projects/ledger-automation/employee-review.png';
import finalOutput from '../assets/projects/ledger-automation/final-output.png';
import logisticsPowerQueryEtl from '../assets/projects/logistics-service-performance-analytics/powerquery-etl.png';
import logisticsAccessRelationshipDiagram from '../assets/projects/logistics-service-performance-analytics/access-relationship-diagram.png';
import logisticsAccessSqlQuery from '../assets/projects/logistics-service-performance-analytics/access-sql-query.png';
import logisticsPbiDataModel from '../assets/projects/logistics-service-performance-analytics/pbi-data-model.png';
import logisticsPbiMeasures from '../assets/projects/logistics-service-performance-analytics/pbi-measures.png';
import logisticsPbiPage1 from '../assets/projects/logistics-service-performance-analytics/pbi-page1.png';
import logisticsPbiPage2 from '../assets/projects/logistics-service-performance-analytics/pbi-page2.png';
import logisticsPbiPage3 from '../assets/projects/logistics-service-performance-analytics/pbi-page3.png';
import logisticsPbiPage4 from '../assets/projects/logistics-service-performance-analytics/pbi-page4.png';
import bocAllocationReviewThumbnail from '../assets/projects/boc-allocation-review-agent/boc-allocation-review-agent-thumbnail.png';
import biDataModelThumbnail from '../assets/projects/bi-data-model/bi-data-model-thumbnail.png';
import biDataModelRelationships from '../assets/projects/bi-data-model/bi-data-model-relationships.png';
import biDataModelSortBefore from '../assets/projects/bi-data-model/bi-data-model-sort-before.png';
import biDataModelSortAfter from '../assets/projects/bi-data-model/bi-data-model-sort-after.png';
import creditRiskClassificationThumbnail from '../assets/projects/credit-risk-classification/credit-risk-classification-thumbnail.png';
import creditRiskClassificationCrossValidation from '../assets/projects/credit-risk-classification/credit-risk-classification-cross-validation.png';
import creditRiskClassificationRocCurve from '../assets/projects/credit-risk-classification/credit-risk-classification-roc-curve.png';
import creditRiskClassificationPredictions from '../assets/projects/credit-risk-classification/credit-risk-classification-predictions.png';
import bestpriceFlightBookingThumbnail from '../assets/projects/bestprice-flight-booking/bestprice-flight-booking-thumbnail.png';
import bestpriceFlightBookingAsIs from '../assets/projects/bestprice-flight-booking/bestprice-flight-booking-as-is.png';
import bestpriceFlightBookingFishbonePopit from '../assets/projects/bestprice-flight-booking/bestprice-flight-booking-fishbone-popit.png';
import bestpriceFlightBookingStakeholderGrid from '../assets/projects/bestprice-flight-booking/bestprice-flight-booking-stakeholder-grid.png';
import bestpriceFlightBookingErd from '../assets/projects/bestprice-flight-booking/bestprice-flight-booking-erd.png';
import dataWarehouseBeautyThumbnail from '../assets/projects/data-warehouse-beauty/data-warehouse-beauty-thumbnail.png';
import dataWarehouseBeautyQuery1 from '../assets/projects/data-warehouse-beauty/data-warehouse-beauty-query-1.png';
import dataWarehouseBeautyQuery2 from '../assets/projects/data-warehouse-beauty/data-warehouse-beauty-query-2.png';
import dataWarehouseBeautyQuery3 from '../assets/projects/data-warehouse-beauty/data-warehouse-beauty-query-3.png';
import cosmeticsWarehouseDatabaseErd from '../assets/projects/cosmetics-warehouse-database/cosmetics-warehouse-database-erd.jpg';
import cosmeticsWarehouseDatabaseRelationalSchema from '../assets/projects/cosmetics-warehouse-database/cosmetics-warehouse-database-relational-schema.png';
import cosmeticsWarehouseDatabaseCreateTable from '../assets/projects/cosmetics-warehouse-database/cosmetics-warehouse-database-sql-server-create-table.png';
import cosmeticsWarehouseDatabaseCreateTriggers from '../assets/projects/cosmetics-warehouse-database/cosmetics-warehouse-database-sql-server-create-triggers.png';
import cosmeticsWarehouseDatabaseQueries from '../assets/projects/cosmetics-warehouse-database/cosmetics-warehouse-database-sql-server-queries.png';
import bigDataPipelineThumbnail from '../assets/projects/bigdata-hadoop-spark/big-data-pipeline-thumbnail.png';
import bigDataPipelineFeatureSelection from '../assets/projects/bigdata-hadoop-spark/big-data-pipeline-feature-selection.png';
import bigDataPipelineCorrelationMatrix from '../assets/projects/bigdata-hadoop-spark/big-data-pipeline-correlation-matrix.png';
import bigDataPipelineClassificationResults from '../assets/projects/bigdata-hadoop-spark/big-data-pipeline-classification-results.png';
import bigDataPipelineRegressionResults from '../assets/projects/bigdata-hadoop-spark/big-data-pipeline-regression-results.png';
import bigDataPipelineFeatureImportance from '../assets/projects/bigdata-hadoop-spark/big-data-pipeline-feature-importance.png';
import bigDataPipelineStreamingDemo from '../assets/projects/bigdata-hadoop-spark/big-data-pipeline-streaming-demo.png';
import siyaSportsBookingHomePage from '../assets/projects/siya-sports-booking-platform/home-page.png';
import siyaSportsBookingOwnerDashboard from '../assets/projects/siya-sports-booking-platform/owner-dashboard-prototype.png';
import type { Locale } from '../i18n/config';

export type LocalizedText = Record<Locale, string>;

export type ProjectMediaItem = {
  src: ImageMetadata;
  title: LocalizedText;
  alt: LocalizedText;
  caption?: LocalizedText;
};

export type ProjectMedia = {
  hero?: ProjectMediaItem;
  gallery?: ProjectMediaItem[];
};

const projectMediaRegistry: Record<string, ProjectMedia> = {
  'logistics-service-performance-analytics': {
    hero: {
      src: logisticsPbiPage1,
      title: {
        en: 'Dashboard page 1 — Executive Overview',
        vi: 'Trang dashboard 1 — Executive Overview',
      },
      caption: {
        en: 'Executive Power BI overview summarizing service performance, delay, customer experience and data quality KPIs.',
        vi: 'Trang tổng quan Power BI tóm tắt các KPI về hiệu suất dịch vụ, delay, trải nghiệm khách hàng và chất lượng dữ liệu.',
      },
      alt: {
        en: 'Power BI Executive Overview dashboard for logistics service performance analytics',
        vi: 'Dashboard Power BI Executive Overview cho phân tích hiệu suất dịch vụ logistics',
      },
    },
    gallery: [
      {
        src: logisticsPowerQueryEtl,
        title: {
          en: 'Power Query ETL workflow',
          vi: 'Quy trình ETL trên Power Query',
        },
        caption: {
          en: 'Power Query transformation workflow used to prepare shipment data for the analytical model.',
          vi: 'Workflow transformation trên Power Query dùng để chuẩn bị dữ liệu shipment cho mô hình phân tích.',
        },
        alt: {
          en: 'Power Query ETL workflow for preparing logistics shipment data',
          vi: 'Quy trình ETL trên Power Query để chuẩn bị dữ liệu shipment logistics',
        },
      },
      {
        src: logisticsAccessRelationshipDiagram,
        title: {
          en: 'Access relationship diagram',
          vi: 'Sơ đồ quan hệ trong Access',
        },
        caption: {
          en: 'Microsoft Access relationship view connecting shipment, SLA, checkpoint, incident and CSI analysis tables.',
          vi: 'Relationship view trong Microsoft Access kết nối các bảng phân tích shipment, SLA, checkpoint, incident và CSI.',
        },
        alt: {
          en: 'Microsoft Access relationship diagram for logistics analytical tables',
          vi: 'Sơ đồ quan hệ Microsoft Access cho các bảng phân tích logistics',
        },
      },
      {
        src: logisticsAccessSqlQuery,
        title: {
          en: 'Access SQL investigation query',
          vi: 'Truy vấn điều tra bằng Access SQL',
        },
        caption: {
          en: 'Access SQL query used to inspect service-quality patterns before building the Power BI report.',
          vi: 'Truy vấn Access SQL dùng để kiểm tra các pattern chất lượng dịch vụ trước khi xây báo cáo Power BI.',
        },
        alt: {
          en: 'Access SQL investigation query for logistics service quality analysis',
          vi: 'Truy vấn điều tra Access SQL cho phân tích chất lượng dịch vụ logistics',
        },
      },
      {
        src: logisticsPbiDataModel,
        title: {
          en: 'Power BI data model',
          vi: 'Mô hình dữ liệu Power BI',
        },
        caption: {
          en: 'Power BI model view organizing the analytical tables used for shipment performance reporting.',
          vi: 'Model view trong Power BI tổ chức các bảng phân tích dùng cho báo cáo hiệu suất shipment.',
        },
        alt: {
          en: 'Power BI data model for logistics shipment performance analytics',
          vi: 'Mô hình dữ liệu Power BI cho phân tích hiệu suất shipment logistics',
        },
      },
      {
        src: logisticsPbiMeasures,
        title: {
          en: 'DAX measures',
          vi: 'Các DAX measures',
        },
        caption: {
          en: 'DAX measures supporting KPIs such as On-Time Rate, Delay Rate, CSI Score, Cost Capture Rate and POD Timeliness.',
          vi: 'Các DAX measures phục vụ KPI như On-Time Rate, Delay Rate, CSI Score, Cost Capture Rate và POD Timeliness.',
        },
        alt: {
          en: 'DAX measures for logistics performance and customer experience KPIs',
          vi: 'Các DAX measures cho KPI hiệu suất logistics và trải nghiệm khách hàng',
        },
      },
      {
        src: logisticsPbiPage1,
        title: {
          en: 'Dashboard page 1 — Executive Overview',
          vi: 'Trang dashboard 1 — Executive Overview',
        },
        caption: {
          en: 'Executive overview page summarizing service performance, delay, customer experience and data quality KPIs.',
          vi: 'Trang executive overview tóm tắt các KPI về hiệu suất dịch vụ, delay, trải nghiệm khách hàng và chất lượng dữ liệu.',
        },
        alt: {
          en: 'Power BI dashboard page 1 Executive Overview for logistics analytics',
          vi: 'Trang dashboard Power BI 1 Executive Overview cho phân tích logistics',
        },
      },
      {
        src: logisticsPbiPage2,
        title: {
          en: 'Dashboard page 2 — Operational Bottlenecks',
          vi: 'Trang dashboard 2 — Operational Bottlenecks',
        },
        caption: {
          en: 'Operational bottlenecks page used to review where shipment delays and service issues concentrate.',
          vi: 'Trang operational bottlenecks dùng để review nơi delay và vấn đề dịch vụ có xu hướng tập trung.',
        },
        alt: {
          en: 'Power BI dashboard page 2 Operational Bottlenecks for logistics analytics',
          vi: 'Trang dashboard Power BI 2 Operational Bottlenecks cho phân tích logistics',
        },
      },
      {
        src: logisticsPbiPage3,
        title: {
          en: 'Dashboard page 3 — Root Cause Analysis & Customer Impact',
          vi: 'Trang dashboard 3 — Root Cause Analysis & Customer Impact',
        },
        caption: {
          en: 'Root cause and customer impact page comparing operational signals with customer experience indicators.',
          vi: 'Trang root cause và customer impact so sánh tín hiệu vận hành với chỉ báo trải nghiệm khách hàng.',
        },
        alt: {
          en: 'Power BI dashboard page 3 Root Cause Analysis and Customer Impact for logistics analytics',
          vi: 'Trang dashboard Power BI 3 Root Cause Analysis và Customer Impact cho phân tích logistics',
        },
      },
      {
        src: logisticsPbiPage4,
        title: {
          en: 'Dashboard page 4 — Operational Priorities & Data Quality',
          vi: 'Trang dashboard 4 — Operational Priorities & Data Quality',
        },
        caption: {
          en: 'Operational priorities and data quality page summarizing recommendation areas and analysis caveats.',
          vi: 'Trang operational priorities và data quality tóm tắt các nhóm khuyến nghị và caveat của phân tích.',
        },
        alt: {
          en: 'Power BI dashboard page 4 Operational Priorities and Data Quality for logistics analytics',
          vi: 'Trang dashboard Power BI 4 Operational Priorities và Data Quality cho phân tích logistics',
        },
      },
    ],
  },
  'cosmetics-warehouse-db': {
    hero: {
      src: cosmeticsWarehouseDatabaseErd,
      title: { en: 'Entity Relationship Diagram', vi: 'Sơ đồ quan hệ thực thể' },
      caption: {
        en: 'ERD modeling the core entities and relationships of the cosmetics warehouse management system.',
        vi: 'ERD mô hình hóa các thực thể cốt lõi và mối quan hệ trong hệ thống quản lý kho mỹ phẩm.',
      },
      alt: {
        en: 'Entity relationship diagram for the cosmetics warehouse management database',
        vi: 'Sơ đồ quan hệ thực thể của cơ sở dữ liệu quản lý kho mỹ phẩm',
      },
    },
    gallery: [
      {
        src: cosmeticsWarehouseDatabaseErd,
        title: { en: 'Entity Relationship Diagram', vi: 'Sơ đồ quan hệ thực thể' },
        caption: {
          en: 'ERD modeling the core entities and relationships of the cosmetics warehouse management system.',
          vi: 'ERD mô hình hóa các thực thể cốt lõi và mối quan hệ trong hệ thống quản lý kho mỹ phẩm.',
        },
        alt: {
          en: 'Entity relationship diagram for the cosmetics warehouse management database',
          vi: 'Sơ đồ quan hệ thực thể của cơ sở dữ liệu quản lý kho mỹ phẩm',
        },
      },
      {
        src: cosmeticsWarehouseDatabaseRelationalSchema,
        title: { en: 'Relational Schema', vi: 'Lược đồ quan hệ' },
        caption: {
          en: 'Relational schema converted from the ERD into SQL Server-ready tables.',
          vi: 'Lược đồ quan hệ được chuyển đổi từ ERD thành các bảng sẵn sàng triển khai trên SQL Server.',
        },
        alt: {
          en: 'Relational schema showing SQL Server tables derived from the cosmetics warehouse ERD',
          vi: 'Lược đồ quan hệ thể hiện các bảng SQL Server được chuyển đổi từ ERD kho mỹ phẩm',
        },
      },
      {
        src: cosmeticsWarehouseDatabaseCreateTable,
        title: { en: 'SQL Server Table Creation', vi: 'Tạo bảng trên SQL Server' },
        caption: {
          en: 'SQL Server implementation of table creation scripts and relational structures.',
          vi: 'Triển khai các script tạo bảng và cấu trúc quan hệ trên SQL Server.',
        },
        alt: {
          en: 'SQL Server table creation scripts implementing the cosmetics warehouse relational structure',
          vi: 'Các script tạo bảng SQL Server triển khai cấu trúc quan hệ của kho mỹ phẩm',
        },
      },
      {
        src: cosmeticsWarehouseDatabaseCreateTriggers,
        title: { en: 'SQL Server Triggers', vi: 'Trigger trên SQL Server' },
        caption: {
          en: 'Trigger implementation used to enforce business rules and maintain data consistency.',
          vi: 'Triển khai trigger để thực thi các quy tắc nghiệp vụ và duy trì tính nhất quán của dữ liệu.',
        },
        alt: {
          en: 'SQL Server trigger implementation for enforcing warehouse business rules and data consistency',
          vi: 'Triển khai trigger SQL Server để thực thi quy tắc nghiệp vụ kho và duy trì tính nhất quán dữ liệu',
        },
      },
      {
        src: cosmeticsWarehouseDatabaseQueries,
        title: { en: 'SQL Queries', vi: 'Truy vấn SQL' },
        caption: {
          en: 'SQL queries used to retrieve and analyze warehouse import, export, product and inventory data.',
          vi: 'Các truy vấn SQL dùng để truy xuất và phân tích dữ liệu nhập kho, xuất kho, sản phẩm và tồn kho.',
        },
        alt: {
          en: 'SQL queries retrieving and analyzing cosmetics warehouse imports, exports, products and inventory',
          vi: 'Các truy vấn SQL truy xuất và phân tích dữ liệu nhập, xuất, sản phẩm và tồn kho mỹ phẩm',
        },
      },
    ],
  },
  'siya-sports-booking': {
    hero: {
      src: siyaSportsBookingHomePage,
      title: { en: 'Customer Homepage', vi: 'Trang chủ khách hàng' },
      caption: {
        en: 'Homepage prototype allowing users to discover sports venues, browse available courts, and begin the booking process.',
        vi: 'Prototype trang chủ cho phép người dùng khám phá địa điểm thể thao, xem sân còn trống và bắt đầu quy trình đặt sân.',
      },
      alt: {
        en: 'Homepage prototype of the SIYA Sports Booking Platform showing venue discovery and booking interface',
        vi: 'Prototype trang chủ của SIYA Sports Booking Platform hiển thị giao diện khám phá địa điểm và đặt sân',
      },
    },
    gallery: [
      {
        src: siyaSportsBookingHomePage,
        title: { en: 'Customer Homepage', vi: 'Trang chủ khách hàng' },
        caption: {
          en: 'Homepage prototype allowing users to discover sports venues, browse available courts, and begin the booking process.',
          vi: 'Prototype trang chủ cho phép người dùng khám phá địa điểm thể thao, xem sân còn trống và bắt đầu quy trình đặt sân.',
        },
        alt: {
          en: 'Homepage prototype of the SIYA Sports Booking Platform showing venue discovery and booking interface',
          vi: 'Prototype trang chủ của SIYA Sports Booking Platform hiển thị giao diện khám phá địa điểm và đặt sân',
        },
      },
      {
        src: siyaSportsBookingOwnerDashboard,
        title: { en: 'Owner Dashboard Prototype', vi: 'Prototype dashboard chủ sân' },
        caption: {
          en: 'Administrative dashboard prototype designed for venue owners to manage bookings, schedules and operational information.',
          vi: 'Prototype dashboard quản trị được thiết kế để chủ sân quản lý đặt sân, lịch hoạt động và thông tin vận hành.',
        },
        alt: {
          en: 'Venue owner dashboard prototype for managing sports court bookings and operations',
          vi: 'Prototype dashboard dành cho chủ sân để quản lý đặt sân thể thao và vận hành',
        },
      },
    ],
  },
  'bigdata-hadoop-spark': {
    hero: {
      src: bigDataPipelineThumbnail,
      title: { en: 'Data Ingestion with HDFS & Spark', vi: 'Nạp dữ liệu với HDFS & Spark' },
      caption: {
        en: 'Reading the Prosper Loan dataset from Hadoop HDFS using Apache Spark.',
        vi: 'Đọc bộ dữ liệu Prosper Loan từ Hadoop HDFS bằng Apache Spark.',
      },
      alt: {
        en: 'Apache Spark reading the Prosper Loan dataset from Hadoop HDFS',
        vi: 'Apache Spark đọc bộ dữ liệu Prosper Loan từ Hadoop HDFS',
      },
    },
    gallery: [
      {
        src: bigDataPipelineThumbnail,
        title: { en: 'Data Ingestion with HDFS & Spark', vi: 'Nạp dữ liệu với HDFS & Spark' },
        caption: {
          en: 'Reading the Prosper Loan dataset from Hadoop HDFS using Apache Spark.',
          vi: 'Đọc bộ dữ liệu Prosper Loan từ Hadoop HDFS bằng Apache Spark.',
        },
        alt: {
          en: 'Apache Spark reading the Prosper Loan dataset from Hadoop HDFS',
          vi: 'Apache Spark đọc bộ dữ liệu Prosper Loan từ Hadoop HDFS',
        },
      },
      {
        src: bigDataPipelineFeatureSelection,
        title: { en: 'Feature Selection', vi: 'Feature Selection' },
        caption: {
          en: 'Reducing the dataset from 81 attributes to 23 business-relevant features.',
          vi: 'Rút gọn bộ dữ liệu từ 81 thuộc tính xuống 23 đặc trưng có ý nghĩa nghiệp vụ.',
        },
        alt: {
          en: 'Feature selection output reducing Prosper Loan attributes to business relevant features',
          vi: 'Kết quả feature selection rút gọn các thuộc tính Prosper Loan thành những đặc trưng có ý nghĩa nghiệp vụ',
        },
      },
      {
        src: bigDataPipelineCorrelationMatrix,
        title: { en: 'EDA Correlation Matrix', vi: 'Ma trận tương quan EDA' },
        caption: {
          en: 'Exploratory analysis of correlations between key numerical variables.',
          vi: 'Phân tích khám phá tương quan giữa các biến số quan trọng.',
        },
        alt: {
          en: 'Correlation matrix showing relationships between key numerical variables in the Prosper Loan analysis',
          vi: 'Ma trận tương quan thể hiện quan hệ giữa các biến số quan trọng trong phân tích Prosper Loan',
        },
      },
      {
        src: bigDataPipelineClassificationResults,
        title: { en: 'Classification Results', vi: 'Kết quả classification' },
        caption: {
          en: 'Comparing classification models for Good Loan and Bad Loan prediction.',
          vi: 'So sánh các mô hình classification để dự đoán Good Loan và Bad Loan.',
        },
        alt: {
          en: 'Classification model results comparing Good Loan and Bad Loan prediction performance',
          vi: 'Kết quả mô hình classification so sánh hiệu suất dự đoán Good Loan và Bad Loan',
        },
      },
      {
        src: bigDataPipelineRegressionResults,
        title: { en: 'Regression Results', vi: 'Kết quả regression' },
        caption: {
          en: 'Comparing regression models for BorrowerAPR prediction.',
          vi: 'So sánh các mô hình regression để dự đoán BorrowerAPR.',
        },
        alt: {
          en: 'Regression model results comparing BorrowerAPR prediction performance',
          vi: 'Kết quả mô hình regression so sánh hiệu suất dự đoán BorrowerAPR',
        },
      },
      {
        src: bigDataPipelineFeatureImportance,
        title: { en: 'Feature Importance', vi: 'Feature Importance' },
        caption: {
          en: 'Identifying the strongest factors influencing BorrowerAPR.',
          vi: 'Xác định các yếu tố có ảnh hưởng mạnh nhất đến BorrowerAPR.',
        },
        alt: {
          en: 'Feature importance chart identifying factors that influence BorrowerAPR',
          vi: 'Biểu đồ feature importance xác định các yếu tố ảnh hưởng đến BorrowerAPR',
        },
      },
      {
        src: bigDataPipelineStreamingDemo,
        title: { en: 'Streaming Demo', vi: 'Streaming demo' },
        caption: {
          en: 'Kafka producer demo sending simulated loan records into the streaming pipeline.',
          vi: 'Demo Kafka producer gửi dữ liệu khoản vay mô phỏng vào streaming pipeline.',
        },
        alt: {
          en: 'Kafka producer demo sending simulated loan records into a streaming pipeline',
          vi: 'Demo Kafka producer gửi các bản ghi khoản vay mô phỏng vào streaming pipeline',
        },
      },
    ],
  },
  'data-warehouse-beauty': {
    hero: {
      src: dataWarehouseBeautyThumbnail,
      title: { en: 'Schema Design', vi: 'Thiết kế schema' },
      caption: {
        en: 'Cosmetics warehouse database schema designed to support sales, service and marketing analysis.',
        vi: 'Schema cơ sở dữ liệu kho mỹ phẩm được thiết kế để hỗ trợ phân tích sales, service và marketing.',
      },
      alt: {
        en: 'Cosmetics warehouse database schema showing the data warehouse model for sales, service and marketing analysis',
        vi: 'Schema cơ sở dữ liệu kho mỹ phẩm thể hiện mô hình data warehouse cho phân tích sales, service và marketing',
      },
    },
    gallery: [
      {
        src: dataWarehouseBeautyThumbnail,
        title: { en: 'Schema Design', vi: 'Thiết kế schema' },
        caption: {
          en: 'Cosmetics warehouse database schema designed to support sales, service and marketing analysis.',
          vi: 'Schema cơ sở dữ liệu kho mỹ phẩm được thiết kế để hỗ trợ phân tích sales, service và marketing.',
        },
        alt: {
          en: 'Cosmetics warehouse database schema showing the data warehouse model for sales, service and marketing analysis',
          vi: 'Schema cơ sở dữ liệu kho mỹ phẩm thể hiện mô hình data warehouse cho phân tích sales, service và marketing',
        },
      },
      {
        src: dataWarehouseBeautyQuery1,
        title: { en: 'MDX Query 1 Result', vi: 'Kết quả MDX Query 1' },
        caption: {
          en: 'Query result analyzing branch revenue, top products, quantity, discount percentage and product contribution by quarter.',
          vi: 'Kết quả query phân tích doanh thu chi nhánh, sản phẩm nổi bật, số lượng, phần trăm giảm giá và đóng góp sản phẩm theo quý.',
        },
        alt: {
          en: 'MDX query result table for branch revenue, top products, quantity, discount percentage and product contribution by quarter',
          vi: 'Bảng kết quả MDX query về doanh thu chi nhánh, sản phẩm nổi bật, số lượng, phần trăm giảm giá và đóng góp sản phẩm theo quý',
        },
      },
      {
        src: dataWarehouseBeautyQuery2,
        title: { en: 'MDX Query 2 Result', vi: 'Kết quả MDX Query 2' },
        caption: {
          en: 'Query result analyzing service cost, customer usage and service contribution across branches.',
          vi: 'Kết quả query phân tích chi phí dịch vụ, mức sử dụng của khách hàng và đóng góp dịch vụ giữa các chi nhánh.',
        },
        alt: {
          en: 'MDX query result table for service cost, customer usage and service contribution across branches',
          vi: 'Bảng kết quả MDX query về chi phí dịch vụ, mức sử dụng của khách hàng và đóng góp dịch vụ giữa các chi nhánh',
        },
      },
      {
        src: dataWarehouseBeautyQuery3,
        title: { en: 'MDX Query 3 Result', vi: 'Kết quả MDX Query 3' },
        caption: {
          en: 'Query result analyzing promotion revenue, units sold, promotion ROI and revenue per unit sold.',
          vi: 'Kết quả query phân tích doanh thu khuyến mãi, số lượng bán ra, ROI khuyến mãi và doanh thu trên mỗi đơn vị bán.',
        },
        alt: {
          en: 'MDX query result table for promotion revenue, units sold, promotion ROI and revenue per unit sold',
          vi: 'Bảng kết quả MDX query về doanh thu khuyến mãi, số lượng bán ra, ROI khuyến mãi và doanh thu trên mỗi đơn vị bán',
        },
      },
    ],
  },
  'bestprice-flight-booking': {
    hero: {
      src: bestpriceFlightBookingThumbnail,
      title: { en: 'To-Be Process', vi: 'Quy trình To-Be' },
      caption: {
        en: 'Redesigned To-Be process for online flight booking.',
        vi: 'Quy trình To-Be được thiết kế lại cho đặt vé máy bay trực tuyến.',
      },
      alt: {
        en: 'Redesigned To-Be process diagram for the BestPrice online flight booking workflow',
        vi: 'Sơ đồ quy trình To-Be được thiết kế lại cho workflow đặt vé máy bay trực tuyến BestPrice',
      },
    },
    gallery: [
      {
        src: bestpriceFlightBookingAsIs,
        title: { en: 'As-Is Process', vi: 'Quy trình As-Is' },
        caption: {
          en: 'Current flight booking process before redesign.',
          vi: 'Quy trình đặt vé máy bay hiện tại trước khi thiết kế lại.',
        },
        alt: {
          en: 'As-Is flight booking process diagram showing the current workflow before redesign',
          vi: 'Sơ đồ quy trình As-Is thể hiện workflow đặt vé máy bay hiện tại trước khi thiết kế lại',
        },
      },
      {
        src: bestpriceFlightBookingStakeholderGrid,
        title: { en: 'Stakeholder Analysis', vi: 'Phân tích stakeholder' },
        caption: {
          en: 'Stakeholder Power/Interest Grid used to identify key groups affected by the system.',
          vi: 'Ma trận Power/Interest Grid dùng để xác định các nhóm stakeholder chính bị ảnh hưởng bởi hệ thống.',
        },
        alt: {
          en: 'Stakeholder Power Interest Grid for the BestPrice flight booking system analysis',
          vi: 'Ma trận Power Interest Grid cho phân tích hệ thống đặt vé máy bay BestPrice',
        },
      },
      {
        src: bestpriceFlightBookingFishbonePopit,
        title: { en: 'Root Cause Analysis', vi: 'Phân tích nguyên nhân gốc' },
        caption: {
          en: 'Fishbone POPIT analysis used to identify process, people, organization, information and technology issues.',
          vi: 'Phân tích Fishbone POPIT dùng để xác định vấn đề về process, people, organization, information và technology.',
        },
        alt: {
          en: 'Fishbone POPIT root cause analysis diagram for process, people, organization, information and technology issues',
          vi: 'Sơ đồ Fishbone POPIT phân tích nguyên nhân gốc theo process, people, organization, information và technology',
        },
      },
      {
        src: bestpriceFlightBookingThumbnail,
        title: { en: 'To-Be Process', vi: 'Quy trình To-Be' },
        caption: {
          en: 'Redesigned To-Be process for online flight booking.',
          vi: 'Quy trình To-Be được thiết kế lại cho đặt vé máy bay trực tuyến.',
        },
        alt: {
          en: 'Redesigned To-Be process diagram for the BestPrice online flight booking workflow',
          vi: 'Sơ đồ quy trình To-Be được thiết kế lại cho workflow đặt vé máy bay trực tuyến BestPrice',
        },
      },
      {
        src: bestpriceFlightBookingErd,
        title: { en: 'Data Design', vi: 'Thiết kế dữ liệu' },
        caption: {
          en: 'Entity Relationship Diagram supporting the proposed booking system.',
          vi: 'Entity Relationship Diagram hỗ trợ hệ thống đặt vé được đề xuất.',
        },
        alt: {
          en: 'Entity Relationship Diagram for the proposed BestPrice flight booking system',
          vi: 'Sơ đồ Entity Relationship Diagram cho hệ thống đặt vé máy bay BestPrice được đề xuất',
        },
      },
    ],
  },
  'credit-score-classification': {
    hero: {
      src: creditRiskClassificationThumbnail,
      title: { en: 'Workflow', vi: 'Workflow' },
      caption: {
        en: 'Complete Orange Data Mining workflow from preprocessing to prediction.',
        vi: 'Workflow Orange Data Mining hoàn chỉnh từ tiền xử lý đến dự đoán.',
      },
      alt: {
        en: 'Orange Data Mining workflow for credit score classification from preprocessing to prediction',
        vi: 'Workflow Orange Data Mining cho phân loại điểm tín dụng từ tiền xử lý đến dự đoán',
      },
    },
    gallery: [
      {
        src: creditRiskClassificationCrossValidation,
        title: { en: 'Model Evaluation', vi: 'Đánh giá mô hình' },
        caption: {
          en: 'Comparing multiple classification models using Cross Validation with evaluation metrics such as AUC, Accuracy, F1 Score, Precision and Recall.',
          vi: 'So sánh nhiều mô hình phân loại bằng Cross Validation với các chỉ số như AUC, Accuracy, F1 Score, Precision và Recall.',
        },
        alt: {
          en: 'Orange Data Mining cross validation results comparing classification models with AUC, accuracy, F1, precision and recall',
          vi: 'Kết quả Cross Validation trong Orange Data Mining so sánh các mô hình phân loại bằng AUC, accuracy, F1, precision và recall',
        },
      },
      {
        src: creditRiskClassificationRocCurve,
        title: { en: 'ROC Analysis', vi: 'Phân tích ROC' },
        caption: {
          en: 'ROC Curve comparison used to evaluate classification performance across different credit score classes.',
          vi: 'So sánh ROC Curve để đánh giá hiệu suất phân loại giữa các nhóm điểm tín dụng.',
        },
        alt: {
          en: 'ROC curve comparison for credit score classification models across different classes',
          vi: 'So sánh ROC curve cho các mô hình phân loại điểm tín dụng theo từng nhóm lớp',
        },
      },
      {
        src: creditRiskClassificationPredictions,
        title: { en: 'Prediction Output', vi: 'Kết quả dự đoán' },
        caption: {
          en: 'Final prediction results exported for business interpretation and downstream analysis.',
          vi: 'Kết quả dự đoán cuối cùng được xuất ra để diễn giải nghiệp vụ và phân tích tiếp theo.',
        },
        alt: {
          en: 'Orange Data Mining prediction output table for credit score classification results',
          vi: 'Bảng kết quả dự đoán trong Orange Data Mining cho bài toán phân loại điểm tín dụng',
        },
      },
    ],
  },
  'bi-data-model': {
    hero: {
      src: biDataModelThumbnail,
      title: { en: 'Data model overview', vi: 'Tổng quan mô hình dữ liệu' },
      caption: {
        en: 'The dimensional model introduces the fact table and supporting dimensions used for Power BI analysis.',
        vi: 'Mô hình dữ liệu dạng dimensional giới thiệu fact table và các dimension phục vụ phân tích trên Power BI.',
      },
      alt: {
        en: 'Power BI dimensional data model with fact and dimension tables',
        vi: 'Mô hình dữ liệu dimensional trên Power BI với fact table và các dimension table',
      },
    },
    gallery: [
      {
        src: biDataModelRelationships,
        title: { en: 'Relationships', vi: 'Relationships' },
        caption: {
          en: 'Building relationships between fact and dimension tables.',
          vi: 'Thiết lập quan hệ giữa fact table và các dimension table.',
        },
        alt: {
          en: 'Power BI model view showing relationships between fact and dimension tables',
          vi: 'Model view trong Power BI hiển thị quan hệ giữa fact table và các dimension table',
        },
      },
      {
        src: biDataModelSortBefore,
        title: { en: 'Before sorting', vi: 'Trước khi sắp xếp' },
        caption: {
          en: 'Month names sorted alphabetically before applying Sort by Column.',
          vi: 'Tên tháng bị sắp xếp theo alphabet trước khi áp dụng Sort by Column.',
        },
        alt: {
          en: 'Power BI chart with month names sorted alphabetically before date table modeling',
          vi: 'Biểu đồ Power BI có tên tháng bị sắp xếp theo alphabet trước khi mô hình hóa Date table',
        },
      },
      {
        src: biDataModelSortAfter,
        title: { en: 'After sorting', vi: 'Sau khi sắp xếp' },
        caption: {
          en: 'Correct chronological ordering after modeling the Date table.',
          vi: 'Thứ tự thời gian hiển thị đúng sau khi mô hình hóa Date table.',
        },
        alt: {
          en: 'Power BI chart with months ordered chronologically after applying Sort by Column',
          vi: 'Biểu đồ Power BI có tháng được sắp xếp đúng thứ tự thời gian sau khi áp dụng Sort by Column',
        },
      },
    ],
  },
  'boc-allocation-review-agent': {
    hero: {
      src: bocAllocationReviewThumbnail,
      title: { en: 'Streamlit dashboard', vi: 'Dashboard Streamlit' },
      alt: {
        en: 'BOC Allocation Review Agent Streamlit dashboard',
        vi: 'Giao diện dashboard của BOC Allocation Review Agent',
      },
    },
  },
  'ledger-automation': {
    hero: {
      src: streamlitHome,
      title: { en: 'Streamlit app overview', vi: 'Tổng quan giao diện Streamlit' },
      caption: {
        en: 'The public Streamlit interface for running the ledger processing workflow.',
        vi: 'Giao diện Streamlit public để chạy workflow xử lý ledger.',
      },
      alt: {
        en: 'Ledger Automation Streamlit application overview screen',
        vi: 'Màn hình tổng quan ứng dụng Streamlit của Ledger Automation',
      },
    },
    gallery: [
      {
        src: uploadArea,
        title: { en: 'Upload and configuration area', vi: 'Khu vực tải file và cấu hình' },
        caption: {
          en: 'The upload area keeps input files and run configuration visible before processing begins.',
          vi: 'Khu vực tải file giúp người dùng kiểm tra file đầu vào và cấu hình trước khi chạy.',
        },
        alt: {
          en: 'Upload and configuration section of the Streamlit ledger automation app.',
          vi: 'Khu vực tải file và cấu hình của ứng dụng Streamlit xử lý ledger.',
        },
      },
      {
        src: workflow,
        title: { en: 'Workflow steps', vi: 'Các bước trong workflow' },
        caption: {
          en: 'The workflow separates automated processing from human review checkpoints.',
          vi: 'Workflow tách rõ phần xử lý tự động và các điểm kiểm duyệt của con người.',
        },
        alt: {
          en: 'Workflow steps for ledger flattening, review, approval, and final output.',
          vi: 'Các bước workflow gồm flatten ledger, review, approve và tạo output cuối.',
        },
      },
      {
        src: vendorReview,
        title: { en: 'Vendor review workbook', vi: 'Workbook review vendor' },
        caption: {
          en: 'Suggested vendor matches are exported for review instead of being applied silently.',
          vi: 'Các gợi ý match vendor được xuất ra để review thay vì tự động áp dụng âm thầm.',
        },
        alt: {
          en: 'Vendor match review workbook generated by the ledger automation pipeline.',
          vi: 'Workbook review vendor match được tạo bởi pipeline tự động hóa ledger.',
        },
      },
      {
        src: employeeReview,
        title: { en: 'Employee review workbook', vi: 'Workbook review employee' },
        caption: {
          en: 'Payroll-related rows receive a separate review step before enrichment.',
          vi: 'Các dòng liên quan đến payroll có bước review riêng trước khi enrich dữ liệu.',
        },
        alt: {
          en: 'Employee extraction review workbook for payroll transaction matching.',
          vi: 'Workbook review employee extraction cho việc match giao dịch payroll.',
        },
      },
      {
        src: finalOutput,
        title: { en: 'Final enriched output', vi: 'Output cuối đã enrich dữ liệu' },
        caption: {
          en: 'Approved matches flow into the final workbook with enriched fields and control sheets.',
          vi: 'Các match đã approve được đưa vào workbook cuối với dữ liệu enrich và các sheet kiểm soát.',
        },
        alt: {
          en: 'Final enriched workbook output produced after approved review steps.',
          vi: 'Workbook output cuối sau khi các bước review đã được approve.',
        },
      },
    ],
  },
};

export function getProjectMedia(projectId: string): ProjectMedia | undefined {
  return projectMediaRegistry[projectId];
}
