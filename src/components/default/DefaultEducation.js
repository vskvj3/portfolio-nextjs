import { achievements, certifications, education } from "@/data/portfolioData";

export default function DefaultEducation() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-10 theme-heading">
          Education & Credentials
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="theme-card p-6">
            <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
              Education
            </h3>
            {education.map((item) => (
              <div key={item.institution}>
                <h4 className="font-semibold" style={{ color: "var(--text-primary)" }}>
                  {item.title}
                </h4>
                <p className="text-sm mt-1" style={{ color: "var(--accent)" }}>
                  {item.institution}
                </p>
                <p className="text-sm mt-2" style={{ color: "var(--text-tertiary)" }}>
                  {item.period} · {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="theme-card p-6">
            <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
              Certifications
            </h3>
            <ul className="space-y-2">
              {certifications.map((certification) => (
                <li key={certification} className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {certification}
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold mt-6 mb-3" style={{ color: "var(--text-primary)" }}>
              Achievement
            </h3>
            <ul className="space-y-2">
              {achievements.map((achievement) => (
                <li key={achievement} className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
