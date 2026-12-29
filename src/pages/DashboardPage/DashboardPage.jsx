import { useCallback, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTransactions } from "../../context/useTransactions";
import styles from "./DashboardPage.module.css";

const formatAmount = (amount) => Number(amount || 0).toLocaleString("fa-IR");

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function normalizeDigits(value = "") {
  return String(value)
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)));
}

function getMonthKey(dateValue) {
  if (!dateValue) return "نامشخص";
  const normalized = normalizeDigits(dateValue).trim();

  const slashOrDashMatch = normalized.match(/^(\d{4})[/-](\d{1,2})/);
  if (slashOrDashMatch) {
    const year = slashOrDashMatch[1];
    const month = slashOrDashMatch[2].padStart(2, "0");
    return `${year}/${month}`;
  }

  return normalized;
}

function DashboardPage() {
  const { state } = useTransactions();
  const transactions = useMemo(() => state.transactions ?? [], [state.transactions]);
  const [selectedMonth, setSelectedMonth] = useState("ALL");

  const {
    totalIncome,
    totalExpense,
    balance,
    monthOptions,
    monthlyChartData,
    pieData,
    filteredSummary,
  } = useMemo(() => {
    const incomeAll = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);

    const expenseAll = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);

    const monthMap = transactions.reduce((acc, t) => {
      const key = getMonthKey(t.date);
      if (!acc[key]) {
        acc[key] = { month: key, income: 0, expense: 0, net: 0 };
      }
      const amount = Number(t.amount || 0);
      if (t.type === "income") {
        acc[key].income += amount;
      } else if (t.type === "expense") {
        acc[key].expense += amount;
      }
      acc[key].net = acc[key].income - acc[key].expense;
      return acc;
    }, {});

    const sortedMonths = Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));

    const activeTransactions =
      selectedMonth === "ALL"
        ? transactions
        : transactions.filter((t) => getMonthKey(t.date) === selectedMonth);

    const periodIncome = activeTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);

    const periodExpense = activeTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);

    return {
      totalIncome: incomeAll,
      totalExpense: expenseAll,
      balance: incomeAll - expenseAll,
      monthOptions: sortedMonths.map((m) => m.month),
      monthlyChartData: sortedMonths,
      pieData: [
        { name: "درآمد", value: periodIncome, color: "#1fa971" },
        { name: "هزینه", value: periodExpense, color: "#f04747" },
      ],
      filteredSummary: {
        income: periodIncome,
        expense: periodExpense,
        balance: periodIncome - periodExpense,
      },
    };
  }, [transactions, selectedMonth]);

  const handleMonthChange = useCallback((event) => {
    setSelectedMonth(event.target.value);
  }, []);

  const hasTransactions = transactions.length > 0;
  const hasPieValues = pieData.some((item) => item.value > 0);

  return (
    <div className={styles.page}>
      <section className={styles.card}>
        <div className={styles.headerRow}>
          <h1 className={styles.title}>داشبورد</h1>

          {hasTransactions && (
            <label className={styles.filterGroup}>
              <span>بازه ماهانه:</span>
              <select className={styles.select} value={selectedMonth} onChange={handleMonthChange}>
                <option value="ALL">همه ماه‌ها</option>
                {monthOptions.map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        {!hasTransactions ? (
          <p className={styles.emptyText}>
            هنوز تراکنشی ثبت نشده است. برای مشاهده نمودارها و تراز، از بخش تراکنش‌ها موردی اضافه
            کنید.
          </p>
        ) : (
          <>
            <div className={styles.statsGrid}>
              <div className={styles.statBox}>
                <span className={styles.statLabel}>مجموع درآمد (کلی)</span>
                <strong className={`${styles.statValue} ${styles.income}`}>
                  <span dir="ltr">+{formatAmount(totalIncome)}</span> تومان
                </strong>
              </div>

              <div className={styles.statBox}>
                <span className={styles.statLabel}>مجموع هزینه (کلی)</span>
                <strong className={`${styles.statValue} ${styles.expense}`}>
                  <span dir="ltr">-{formatAmount(totalExpense)}</span> تومان
                </strong>
              </div>

              <div className={styles.statBox}>
                <span className={styles.statLabel}>تراز نهایی (کلی)</span>
                <strong
                  className={`${styles.statValue} ${balance >= 0 ? styles.income : styles.expense}`}
                >
                  <span dir="ltr">
                    {balance >= 0 ? "+" : "-"}
                    {formatAmount(Math.abs(balance))}
                  </span>{" "}
                  تومان
                </strong>
              </div>

              {selectedMonth !== "ALL" && (
                <div className={styles.statBox}>
                  <span className={styles.statLabel}>تراز ماه ({selectedMonth})</span>
                  <strong
                    className={`${styles.statValue} ${
                      filteredSummary.balance >= 0 ? styles.income : styles.expense
                    }`}
                  >
                    <span dir="ltr">
                      {filteredSummary.balance >= 0 ? "+" : "-"}
                      {formatAmount(Math.abs(filteredSummary.balance))}
                    </span>{" "}
                    تومان
                  </strong>
                </div>
              )}
            </div>

            <div className={styles.chartsGrid}>
              <div className={styles.chartCard}>
                <h2 className={styles.chartTitle}>
                  نسبت درآمد به هزینه {selectedMonth === "ALL" ? "(کلی)" : `(${selectedMonth})`}
                </h2>

                {!hasPieValues ? (
                  <p className={styles.emptyText}>مقداری برای رسم نمودار در این بازه نیست.</p>
                ) : (
                  <div dir="ltr" className={styles.chartWrapper}>
                    <ResponsiveContainer width="100%" height={290}>
                      <PieChart>
                        <Pie
                          data={pieData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="46%"
                          innerRadius={56}
                          outerRadius={92}
                          paddingAngle={3}
                        >
                          {pieData.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(val) => `${formatAmount(val)} تومان`} />
                        <Legend wrapperStyle={{ fontSize: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              <div className={styles.chartCard}>
                <h2 className={styles.chartTitle}>مقایسه ماهانه درآمد و هزینه</h2>
                <div dir="ltr" className={styles.chartWrapper}>
                  <ResponsiveContainer width="100%" height={290}>
                    <BarChart
                      data={monthlyChartData}
                      margin={{ top: 12, right: 16, left: 16, bottom: 8 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e1e3e7" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis
                        orientation="right"
                        width={105}
                        tick={{ fontSize: 11 }}
                        tickFormatter={(val) =>
                          val >= 1_000_000 ? `${(val / 1_000_000).toFixed(0)}M` : formatAmount(val)
                        }
                      />
                      <Tooltip formatter={(val) => `${formatAmount(val)} تومان`} />
                      <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
                      <Bar
                        dataKey="income"
                        name="درآمد"
                        fill="#1fa971"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={56}
                      />
                      <Bar
                        dataKey="expense"
                        name="هزینه"
                        fill="#f04747"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={56}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

export default DashboardPage;
