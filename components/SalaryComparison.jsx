import styles from "./SalaryComparison.module.css";

const salaryRows = [
  {
    level: "Intern",
    role: "Digital Marketing & AI Intern",
    packageStr: "INR 1,80,000 – 2,40,000",
  },
  {
    level: "Fresher",
    role: "Junior Digital Marketing / AI Executive",
    packageStr: "INR 3,60,000 – 5,50,000",
  },
  {
    level: "1 Year Experience",
    role: "Digital Marketing & Performance Specialist",
    packageStr: "INR 5,00,000 – 7,50,000",
  },
  {
    level: "3 Year Experience",
    role: "Digital Marketing & Growth Manager",
    packageStr: "INR 8,00,000 – 12,00,000",
  },
  {
    level: "5+ Year Experience",
    role: "Senior Growth Lead / Data & AI Strategist",
    packageStr: "INR 12,00,000 – 18,00,000",
  },
  {
    level: "10 Year Experience",
    role: "Digital Marketing Director / Head of Growth",
    packageStr: "INR 18,00,000 – 30,00,000",
  },
];

const jobRoles = [
  "Performance Marketing Specialist",
  "SEO & Growth Strategist",
  "AI & Data Analytics Executive",
  "Social Media & Brand Manager",
  "Cyber Security Analyst",
];

export default function SalaryComparison() {
  return (
    <section
      className={styles.section}
      aria-labelledby="salary-comparison-title"
    >
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Career &amp; Salary Snapshot</p>
        <h2 className={styles.title} id="salary-comparison-title">
          See How Digital Skills Can Expand Your Career Options
        </h2>
        <p className={styles.description}>
          Explore realistic yearly package growth across experience levels in Digital Marketing, AI, Data Science &amp; Cyber Security.
        </p>

        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Experience Level</th>
                <th scope="col">Job Role</th>
                <th scope="col">Yearly Package</th>
              </tr>
            </thead>
            <tbody>
              {salaryRows.map((row) => (
                <tr key={row.level}>
                  <td className={styles.levelCell}>{row.level}</td>
                  <td className={styles.roleCell}>{row.role}</td>
                  <td className={styles.packageCell}>{row.packageStr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.jobs}>
          <h3>Roles you can target with relevant skills and a portfolio</h3>
          <ul>
            {jobRoles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
