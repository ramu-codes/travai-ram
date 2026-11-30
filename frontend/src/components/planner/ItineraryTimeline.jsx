/** File: src/components/planner/ItineraryTimeline.jsx — Accessible vertical day-by-day plan. */
export default function ItineraryTimeline({ days = [] }) {
  return <div className="timeline">{days.map((item) => <article key={item.day} className="timeline__day"><span className="timeline__marker">{item.day}</span><div><p className="eyebrow">Day {item.day}</p><h3>{item.title}</h3><dl><div><dt>Morning</dt><dd>{item.morning || 'No activity provided'}</dd></div><div><dt>Afternoon</dt><dd>{item.afternoon || 'No activity provided'}</dd></div><div><dt>Evening</dt><dd>{item.evening || 'No activity provided'}</dd></div></dl>{item.estimatedCost > 0 && <p className="day-cost">Estimated day cost: ₹{item.estimatedCost.toLocaleString('en-IN')}</p>}</div></article>)}</div>;
}
