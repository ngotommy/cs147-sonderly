const STEPS = [
  { title: 'Needfinding', body: 'Interviews and observations with potential users.' },
  { title: 'Ideation', body: 'Brainstorming and narrowing down concepts.' },
  { title: 'Prototyping', body: 'Low-fi and med-fi prototypes to test ideas.' },
  { title: 'Testing', body: 'Usability testing and iteration on feedback.' },
]

export default function Process() {
  return (
    <section id="process" className="band process">
      <h2>Our process</h2>
      <p className="lead">How we went from an idea to Sonderly.</p>
      <ol className="steps">
        {STEPS.map((step, i) => (
          <li key={step.title} className="step">
            <h3>
              <span className="step-number">0{i + 1}</span> {step.title}
            </h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
