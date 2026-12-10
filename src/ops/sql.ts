import { format, type SqlLanguage } from "sql-formatter";
import type { Op } from "./types";

const L = (tr: string, en: string) => ({ tr, en });

export const OPS = {
  "sql-formatter": {
    params: [
      { key: "language", kind: "choice", label: L("Dil", "Dialect"), default: "sql", options: [["sql", "Standard SQL"], ["postgresql", "PostgreSQL"], ["mysql", "MySQL"], ["mariadb", "MariaDB"], ["sqlite", "SQLite"], ["tsql", "SQL Server"], ["plsql", "Oracle PL/SQL"], ["bigquery", "BigQuery"], ["snowflake", "Snowflake"], ["redshift", "Redshift"], ["spark", "Spark"], ["trino", "Trino"], ["db2", "DB2"], ["duckdb", "DuckDB"], ["clickhouse", "ClickHouse"]].map(([value, label]) => ({ value, label })) },
      { key: "case", kind: "choice", label: L("Anahtar kelimeler", "Keywords"), default: "upper", options: [{ value: "upper", label: "SELECT" }, { value: "lower", label: "select" }, { value: "preserve", label: L("Olduğu gibi", "As written") }] },
      { key: "indent", kind: "choice", label: L("Girinti", "Indent"), default: "2", options: [{ value: "2", label: "2" }, { value: "4", label: "4" }, { value: "tab", label: L("Sekme", "Tab") }] },
    ],
    sample: L("select k.id, k.ad, count(s.id) as siparis_sayisi from kullanicilar k left join siparisler s on s.kullanici_id = k.id where k.durum = 'aktif' and s.tarih >= '2026-01-01' group by k.id, k.ad having count(s.id) > 3 order by siparis_sayisi desc limit 20;", "select u.id, u.name, count(o.id) as order_count from users u left join orders o on o.user_id = u.id where u.status = 'active' and o.created_at >= '2026-01-01' group by u.id, u.name having count(o.id) > 3 order by order_count desc limit 20;"),
    fn: (t, p) =>
      t.trim()
        ? format(t, {
            language: p.language as SqlLanguage,
            keywordCase: p.case as "upper" | "lower" | "preserve",
            functionCase: p.case as "upper" | "lower" | "preserve",
            tabWidth: p.indent === "tab" ? 2 : Number(p.indent),
            useTabs: p.indent === "tab",
          })
        : "",
    out: { name: "query.sql", type: "application/sql" },
  },
} satisfies Record<string, Op>;
