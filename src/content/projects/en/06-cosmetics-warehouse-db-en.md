---
project_id: cosmetics-warehouse-db
language: en
tier: more
order: 6
title: "Cosmetics Warehouse Management Database Design"
subtitle: "From business requirements to a complete relational database on SQL Server"
tags: ["SQL Server", "ERD", "Data Normalization", "Trigger", "Database Design"]
course: "Database Systems"
team_size: 5
---

## The problem: when a business needs tight control over the flow of goods

The team discussed and chose a cosmetics warehouse management problem — a domain with its own quirks: products have expiration dates, need to be tracked per warehouse, and every inbound/outbound transaction has to be recorded accurately to avoid inventory discrepancies. The hypothetical business needed a system to manage multiple warehouses at once, track products by location, manage the inbound process from suppliers, the outbound process to customers, and most importantly — keep data accurate every time a transaction occurs.

This was one of the first projects to approach database design from scratch — not just writing SQL statements, but having to ask: what entities does this system actually need, and how do they relate to each other?

## Role: from modeling to implementation on SQL Server

Led the following work:

- Designed the ERD in draw.io based on the database structure the team had agreed on
- Built the tables in Microsoft SQL Server
- Added sample data to the system (combining data the team built manually with AI-generated data, then edited to match cosmetics warehouse operations)
- Helped finalize the report and presentation slides

## The process: when the hardest part isn't writing SQL, but thinking through the relationships correctly

The biggest challenge wasn't query syntax — it was correctly modeling the detail tables, especially CHITIETPHIEUNHAP (inbound transaction details) and CHITIETPHIEUXUAT (outbound transaction details). Getting the relationships right between SANPHAM (Product) and CHITIETPHIEUNHAP, between CHITIETPHIEUNHAP and PHIEUNHAP, and the equivalent on the outbound side, took multiple rounds of team discussion to make sure the model accurately reflected the business logic while avoiding redundant data.

The workflow followed standard database design steps:

1. Analyze the warehouse management problem and identify the necessary entities and attributes
2. Design the ERD, determining cardinality between entities
3. Convert the ERD into a relational model (RD)
4. Normalize the data to remove redundancy and ensure integrity
5. Design constraints: Primary Key, Foreign Key, Composite Key, CHECK Constraint, UNIQUE Constraint
6. Build the actual database in SQL Server and generate sample data
7. Write queries to extract data, using JOIN, GROUP BY, Aggregate Queries, and Common Table Expressions (CTE)
8. Build Triggers to enforce data consistency

## Results

- Designed a complete relational database with 10 tables
- Successfully implemented in Microsoft SQL Server with full integrity constraints
- Deployed triggers for key operations: checking production/expiration dates, automatically updating stock on outbound transactions, and preventing deletion of inbound records to protect transaction history
- Wrote representative analytical queries: total monthly revenue, total inbound value per supplier, staff count per warehouse, and months with below-average revenue
- Completed the full report and presentation as required by the course

## The biggest takeaway

This project served as the SQL and database design foundation before going deeper into Data Analytics and Data Engineering in later coursework. The clearest lesson was the importance of normalization — a design that looks simple can still lead to duplicate or inconsistent data once the system runs in practice if keys and relationships aren't carefully defined. The role of Triggers in automatically enforcing data correctness was also a concept understood much more deeply through this project.

## If I did it again

- Add Stored Procedures to encapsulate more complex business logic
- Build Views to support reporting and avoid rewriting long queries repeatedly
- Design user permissions for the system
- Normalize the database further, especially the detail/transaction tables
- Choose a dataset with more real-world relevance and analytical potential
- Write more analytical queries aimed at business insight, rather than stopping at basic statistical queries

## MDX Analysis Queries

These MDX queries were used to analyze branch revenue, service performance and marketing campaign effectiveness from the OLAP cube.

<details class="project-code-accordion__item">
<summary class="project-code-accordion__summary">Query 1 — Branch Revenue & Product Contribution</summary>

```mdx
WITH
    MEMBER [Measures].[Total Branch Revenue] AS
            ([Measures].[Net Revenue],
         [DIM BRANCH].[Branch Name].CurrentMember,
         [DIM TIME].[Day Time Bucket].DefaultMember,
         [DIM PRODUCT].[Product Name].DefaultMember),
        FORMAT_STRING = "Currency"
    MEMBER [Measures].[Product Contribution to Branch] AS
        IIF(
            [Measures].[Total Branch Revenue] = 0,
            NULL,
            [Measures].[Net Revenue] / [Measures].[Total Branch Revenue]
        ),
        FORMAT_STRING = "Percent"
    MEMBER [Measures].[Total Quantity] AS
        SUM(
            [DIM TIME].[Day Time Bucket].[Day Time Bucket].Members,
            [Measures].[Quantity]
        ),
        FORMAT_STRING = "#,##0"
    MEMBER [Measures].[Discount Impact on Quantity] AS
        IIF(
            [Measures].[Discount Percent] = 0,
            NULL,
            [Measures].[Total Quantity] / [Measures].[Discount Percent]
        ),
        FORMAT_STRING = "#,##0.00"
SELECT
    NON EMPTY {
        [Measures].[Net Revenue],
        [Measures].[Total Quantity],
        [Measures].[Discount Percent],
        [Measures].[Total Branch Revenue],
        [Measures].[Product Contribution to Branch],
        [Measures].[Discount Impact on Quantity]
    } ON COLUMNS,
    NON EMPTY (
        NONEMPTY(
            GENERATE(
                NONEMPTY(
                    TOPCOUNT(
                        [DIM BRANCH].[Branch Name].[Branch Name].Members,
                        10,
                        [Measures].[Net Revenue]
                    ),
                    [Measures].[Net Revenue]
                ),
                CROSSJOIN(
                    [DIM BRANCH].[Branch Name].CurrentMember,
                    CROSSJOIN(
                        NONEMPTY(
                            TOPCOUNT(
                                [DIM PRODUCT].[Product Name].[Product Name].Members,
                                1,
                                [Measures].[Net Revenue]
                            ),
                            [Measures].[Net Revenue]
                        ),
                        CROSSJOIN(
                            NONEMPTY(
                                TOPCOUNT(
                                    [DIM TIME].[Day Time Bucket].[Day Time Bucket].Members,
                                    1,
                                        ([Measures].[Net Revenue],
                     [DIM BRANCH].[Branch Name].CurrentMember,
                    [DIM PRODUCT].[Product Name].CurrentMember)
                                ),
                                [Measures].[Net Revenue]
                            ),
                            [DIM DATE].[Quarter].[Quarter].Members
                        )
                    )
                )
            ),
            [Measures].[Net Revenue]
        )
    ) ON ROWS
FROM [CSDLNC_COSMETIC]
WHERE (
    [DIM DATE].[Year].[2023]
)
```

</details>

<details class="project-code-accordion__item">
<summary class="project-code-accordion__summary">Query 2 — Service Cost & Customer Usage</summary>

```mdx
WITH
    MEMBER [Measures].[Total Branch Service Cost] AS
            ([Measures].[Service Cost],
         [DIM BRANCH].[Branch Name].CurrentMember,
         [DIM TIME].[Day Time Bucket].DefaultMember,
         [DIM SERVICE TYPE].[Type Name].DefaultMember),
        FORMAT_STRING = "Currency"
    MEMBER [Measures].[Service Contribution to Branch] AS
        IIF(
            [Measures].[Total Branch Service Cost] = 0,
            NULL,
            [Measures].[Service Cost] / [Measures].[Total Branch Service Cost]
        ),
        FORMAT_STRING = "Percent"
    MEMBER [Measures].[Total Customer Usage] AS
        COUNT(
            NONEMPTY(
                [DIM CUSTOMER].[Customer ID].[Customer ID].Members,
                [Measures].[Service Cost]
            )
        ),
        FORMAT_STRING = "#,##0"
    MEMBER [Measures].[Service Cost per Customer] AS
        IIF(
            [Measures].[Total Customer Usage] = 0,
            NULL,
            [Measures].[Service Cost] / [Measures].[Total Customer Usage]
        ),
        FORMAT_STRING = "Currency"
SELECT
    NON EMPTY {
        [Measures].[Service Cost],
        [Measures].[Total Customer Usage],
        [Measures].[Total Branch Service Cost],
        [Measures].[Service Contribution to Branch],
        [Measures].[Service Cost per Customer]
    } ON COLUMNS,
    NON EMPTY (
        GENERATE(
            TOPCOUNT(
                [DIM BRANCH].[Branch Name].[Branch Name].Members,
                10,
                [Measures].[Service Cost]
            ),
            CROSSJOIN(
                [DIM BRANCH].[Branch Name].CurrentMember,
                CROSSJOIN(
                    TOPCOUNT(
                        [DIM SERVICE TYPE].[Type Name].[Type Name].Members,
                        1,
                        [Measures].[Service Cost]
                    ),
                    TOPCOUNT(
                        [DIM TIME].[Day Time Bucket].[Day Time Bucket].Members,
                        1,
                        ([Measures].[Service Cost],
            [DIM BRANCH].[Branch Name].CurrentMember,
            [DIM SERVICE TYPE].[Type Name].CurrentMember)
                    )
                )
            )
        )
    ) ON ROWS
FROM [CSDLNC_COSMETIC]
WHERE (
    [DIM DATE].[Year].[2023]
)
```

</details>

<details class="project-code-accordion__item">
<summary class="project-code-accordion__summary">Query 3 — Promotion ROI & Revenue per Unit Sold</summary>

```mdx
WITH
    MEMBER [Measures].[Total Units Sold Across Months] AS
        SUM(
            NONEMPTY(
                [DIM DATE].[Month].[Month].Members,
                [Measures].[Unit Sold]
            ),
            [Measures].[Unit Sold]
        ),
        FORMAT_STRING = "#,##0"
    MEMBER [Measures].[Promotion ROI] AS
        IIF(
            [Measures].[Promotion Cost] = 0,
            NULL,
            ([Measures].[Promotion Revenue] - [Measures].[Promotion Cost]) / [Measures].[Promotion Cost] * 100
        ),
        FORMAT_STRING = "#,##0.00"
    MEMBER [Measures].[Revenue per Unit Sold] AS
        IIF(
            [Measures].[Unit Sold] = 0,
            NULL,
            [Measures].[Promotion Revenue] / [Measures].[Unit Sold]
        ),
        FORMAT_STRING = "Currency"
SELECT
    NON EMPTY {
        [Measures].[Promotion Revenue],
        [Measures].[Unit Sold],
        [Measures].[Promotion Cost],
        [Measures].[Total Units Sold Across Months],
        [Measures].[Promotion ROI],
        [Measures].[Revenue per Unit Sold]
    } ON COLUMNS,
    NON EMPTY (
        NONEMPTY(
            GENERATE(
                NONEMPTY(
                    TOPCOUNT(
                        [DIM MARKETING CAMPAIGN].[Campaign Name].[Campaign Name].Members,
                       10,
                        [Measures].[Promotion Revenue]
                    ),
                    [Measures].[Promotion Revenue]
                ),
                CROSSJOIN(
                    {[DIM MARKETING CAMPAIGN].[Campaign Name].CurrentMember},
                    CROSSJOIN(
                        NONEMPTY(
                            TOPCOUNT(
                                [DIM PRODUCT].[Product Name].[Product Name].Members,
                                1,
                                [Measures].[Unit Sold]
                            ),
                            [Measures].[Unit Sold]
                        ),
                        NONEMPTY(
                            TOPCOUNT(
                                [DIM DATE].[Month].[Month].Members,
                                1,
                                [Measures].[Promotion Revenue]
                            ),
                            [Measures].[Promotion Revenue]
                        )
                    )
                )
            ),
            [Measures].[Promotion Revenue]
        )
    ) ON ROWS
FROM [CSDLNC_COSMETIC]
WHERE (
    [DIM DATE].[Year].[2023]
)
```

</details>
