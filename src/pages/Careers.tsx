import { PageEnd, PageTop, RuledList } from '../components/Blocks';
import { perks, roles, type Role } from '../data/careers';
import { mailto } from '../data/site';

function applyLink(role: Role) {
  return mailto(
    `Application for ${role.title} - [Your Name]`,
    `Hi Cortavia team,\n\nPlease find attached my resume for the ${role.title} position.\n\nLinkedIn / portfolio: \n\nThank you,\n[Your Name]`,
  );
}

export default function Careers() {
  return (
    <>
      <PageTop title="Help owners take charge of AI">
        Cortavia is fully online. We look for people who can explain difficult things simply and want
        to learn on real problems.
      </PageTop>

      {roles.map((r) => (
        <section key={r.id} id={r.id} className="section section-tint">
          <div className="container">
            <h2 className="h2">{r.title}</h2>
            <p className="muted role-type">{r.type}</p>
            <p className="home-intro">{r.summary}</p>
            <div className="home-two role-lists">
              <div>
                <h3>What you will do</h3>
                <ul>
                  {r.doing.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Who we are looking for</h3>
                <ul>
                  {r.looking.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
            <a className="btn btn-primary" href={applyLink(r)}>
              Apply by email
            </a>
          </div>
        </section>
      ))}

      <section className="section" aria-labelledby="expect-h">
        <div className="container home-two">
          <h2 id="expect-h" className="h2">
            What you can expect
          </h2>
          <RuledList items={perks} />
        </div>
      </section>

      <PageEnd
        title="No role that fits?"
        text="Send your resume and a line about what you would like to work on. Add a link to your portfolio or LinkedIn."
        button="Email us"
        href={mailto('Careers at Cortavia')}
      />
    </>
  );
}
