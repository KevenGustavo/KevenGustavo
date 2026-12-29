<div align="center">

# Keven Gomes

**Data Engineer & Analytics Engineer**
`Snowflake` · `dbt Core` · `Apache Airflow` · `AWS` · `PostgreSQL HA` · `SQL` · `Python`

São Luís, Brazil (UTC-3 · US & EU Overlap) · B.E. in Computer Engineering @ UFMA · English C1

<p>
  <a href="https://kevengustavo.github.io">
    <img src="https://img.shields.io/badge/Interactive_Portfolio-kevengustavo.github.io-0284C7?style=for-the-badge&logo=githubpages&logoColor=white" alt="Interactive Portfolio" />
  </a>
  <a href="https://www.linkedin.com/in/keven-gomes">
    <img src="https://img.shields.io/badge/LinkedIn-keven--gomes-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="mailto:kevengustavo2012@gmail.com">
    <img src="https://img.shields.io/badge/Email-kevengustavo2012@gmail.com-047857?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>
</p>

</div>

---

I build **resilient cloud ELT pipelines**, **governed dimensional models**, and **high-availability relational databases**. My work bridges database reliability (`99.99%+` uptime across `200+` retail stores) with modern cloud analytics engineering (`Snowflake`, `dbt`, `Airflow`, `AWS`, `CI/CD`, and `FinOps`) so teams get fast, trustworthy data without brittle manual workflows.

> **Interactive Case Studies, Architecture Diagrams & Consulting Info:** visit **[kevengustavo.github.io](https://kevengustavo.github.io)** *(EN / PT-BR)*.

---

### Core Engineering Focus

```mermaid
flowchart LR
    SRC["Operational Sources\nPostgreSQL • MongoDB\nSAP ERP • REST APIs"] --> ORCH["Ingestion & Orchestration\nPython • Apache Airflow\nAirflow 3 Assets • VTOM"]
    ORCH --> WH["Cloud Warehouses & Lakes\nSnowflake (AWS) • BigQuery (GCP)\nAzure ADLS Gen2 (Terraform IaC)"]
    WH --> MOD["Transformation & QA\ndbt Core • Medallion • Kimball\nSCD Type 2 • Data Quality & FinOps"]
    MOD --> SERV["Reliable Delivery\nPostgreSQL HA (Patroni/HAProxy)\nFastAPI • Metabase • Power BI"]
```

---

### Featured Architecture & Engineering Case Studies

| Project | Architecture & Verified Impact | Core Stack | Links |
| :--- | :--- | :--- | :--- |
| **E-Commerce Modern Data Stack** | Nested MongoDB JSON → PostgreSQL ELT with atomic Python batching (**zero XCom bloat**), `WITH ORDINALITY` unnesting, MD5 surrogate keys, dbt contract gates via Astronomer Cosmos & Star Schema BI. | `Python`, `MongoDB`, `PostgreSQL`, `Airflow`, `dbt Core`, `Metabase`, `Docker` | [Repo](https://github.com/KevenGustavo/mds-mongodb-dbt-project) · [Case](https://kevengustavo.github.io/#cases) |
| **PostgreSQL 16 HA & Chaos Lab** | 3-node Raft quorum cluster (`N/2 + 1`) validated under unannounced `docker kill` leader crashes via a multithreaded Python SRE chaos suite: **RPO = 0** and **26.08s auto-failover** with `pg_rewind`. | `PostgreSQL 16`, `Patroni`, `etcd`, `HAProxy`, `Docker`, `Python` | [Repo](https://github.com/KevenGustavo/postgres-ha-auto-failover-lab) · [Case](https://kevengustavo.github.io/#cases) |
| **SQL Server Medallion Warehouse** | Automated CRM + ERP Enterprise DW using `BULK INSERT`, T-SQL `ROW_NUMBER()` dedup, `LEAD()` **SCD Type 2**, Kimball Star Schema, and SQL QA gates (**100% referential integrity**, zero fan-outs). | `SQL Server 2022`, `T-SQL`, `Python (pyodbc)`, `Kimball`, `Docker` | [Repo](https://github.com/KevenGustavo/data-warehouse-project) · [Case](https://kevengustavo.github.io/#cases) |
| **VIGITEL Health Data Platform** | 18-year longitudinal public health pipeline (2006–2024, 27 capitals) in PostgreSQL 18 Medallion, async FastAPI BFF (**5–15ms** cached latency), Vue 3/ECharts, and GitHub Actions CI/CD (**83 tests**). | `PostgreSQL 18`, `FastAPI`, `Vue 3`, `ECharts`, `GitHub Actions`, `Docker` | [Repo](https://github.com/KevenGustavo/vigitel-dashboard) · [Live Demo](https://vigitel-dashboard.vercel.app) |
| **GCP MovieLens Analytics Pipeline** | Cloud-native Modern Data Stack ELT landing raw data in GCS, pushing dimensional modeling and automated SQL Data Quality checks into BigQuery via Apache Airflow and Metabase. | `GCP (GCS, BigQuery)`, `Apache Airflow`, `Python`, `SQL`, `Metabase` | [Repo](https://github.com/KevenGustavo/movie-analytics-pipeline) · [Case](https://kevengustavo.github.io/#cases) |
| **Oceanix Azure Data Platform** | Declarative Medallion Data Lake on Azure ADLS Gen2 (HNS) provisioned **100% via Terraform IaC**, combining **Airflow 3 Assets** and **PySpark** to correlate vessel & marine weather telemetry. | `Azure ADLS Gen2`, `Terraform`, `Airflow 3`, `PySpark`, `Docker` | [Repo](https://github.com/KevenGustavo/oceanix-data-plataform) · [Case](https://kevengustavo.github.io/#cases) |

---

### Core Stack

- **Data Engineering & Modeling:** `Snowflake` · `dbt Core` · `Apache Airflow` · `Medallion Architecture` · `Kimball Star Schema` · `SCD Type 2` · `Data Quality` · `Data Lineage` · `FinOps`
- **Cloud & Infrastructure as Code:** `AWS` · `Microsoft Azure (ADLS Gen2, Azure SQL)` · `Google Cloud (BigQuery, GCS)` · `Terraform` · `Docker` · `GitLab CI` · `GitHub Actions`
- **Databases & Reliability:** `PostgreSQL (16/18)` · `Microsoft SQL Server (T-SQL)` · `Query Performance Tuning` · `Patroni` · `etcd` · `HAProxy` · `PgBouncer` · `MongoDB`
- **Languages & BI:** `SQL` · `Python (Pandas, NumPy, FastAPI)` · `Power BI` · `Looker Studio` · `Metabase`
- **Continuous Exploration *(personal projects & study)*:** `Apache Spark / PySpark` · `Databricks` · `Delta Lake`

---

### Live Public Portfolio Snapshot

<!-- GITHUB-METRICS:START -->
| Repository | Primary Language | Last Push | Live / Docs |
| :--- | :--- | :---: | :--- |
| [`mds-mongodb-dbt-project`](https://github.com/KevenGustavo/mds-mongodb-dbt-project) | Python | 2026-07-14 | [Architecture Case](https://kevengustavo.github.io/#cases) |
| [`postgres-ha-auto-failover-lab`](https://github.com/KevenGustavo/postgres-ha-auto-failover-lab) | Python | 2026-06-23 | [Architecture Case](https://kevengustavo.github.io/#cases) |
| [`data-warehouse-project`](https://github.com/KevenGustavo/data-warehouse-project) | TSQL | 2026-07-05 | [Architecture Case](https://kevengustavo.github.io/#cases) |
| [`vigitel-dashboard`](https://github.com/KevenGustavo/vigitel-dashboard) | Vue | 2026-09-29 | [Live Demo](https://vigitel-dashboard.vercel.app) |
| [`movie-analytics-pipeline`](https://github.com/KevenGustavo/movie-analytics-pipeline) | Python | 2026-04-15 | [Architecture Case](https://kevengustavo.github.io/#cases) |
| [`oceanix-data-plataform`](https://github.com/KevenGustavo/oceanix-data-plataform) | Python | 2026-12-29 | [Architecture Case](https://kevengustavo.github.io/#cases) |

<sub>Automatically refreshed via GitHub Actions from public repositories only · 25 public repositories · Last sync: 2026-12-29</sub>
<!-- GITHUB-METRICS:END -->

---

### Connect & Selected Advisory

Always happy to connect about Data Engineering, Analytics Engineering, database reliability, or scoped technical projects:

- **Portfolio & Architecture Briefs:** [kevengustavo.github.io](https://kevengustavo.github.io)
- **LinkedIn:** [linkedin.com/in/keven-gomes](https://www.linkedin.com/in/keven-gomes)
- **Email:** [kevengustavo2012@gmail.com](mailto:kevengustavo2012@gmail.com)
