import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Experience() {
    const { rows: experiences } = await sql`
        SELECT id, title, company, tags, description, period
        FROM experiences
        ORDER BY sort_order ASC, id ASC
    `;

    return (
        <div>
            {experiences.map((e) => (
                <div className="card" key={e.id}>
                    <div className="card-title">
                        <div className="card-title-row">
                            <h3>{e.title}</h3>
                            {e.period && <span className="card-period">{e.period}</span>}
                        </div>
                        {e.company && <p className="card-company">{e.company}</p>}
                        <div className="card-header-tags card-tags-row">
                            {(e.tags || []).map((tag, i) => (
                                <span className="card-tag" key={i}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                    <p className="card-description card-description-last">{e.description}</p>
                </div>
            ))}
        </div>
    );
}
