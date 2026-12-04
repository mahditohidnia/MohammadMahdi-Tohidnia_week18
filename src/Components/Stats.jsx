
function Stats({ total, selected, results }) {
  const statistics = [
    {
      id: 1,
      title: "کل مخاطبین",
      value: total,
      icon: "♧",
      color: "purple",
    },
    {
      id: 2,
      title: "مخاطبین انتخاب شده",
      value: selected,
      icon: "✓",
      color: "green",
    },
    {
      id: 3,
      title: "نتایج جستجو",
      value: results,
      icon: "⌕",
      color: "orange",
    },
  ];

  return (
    <section className="stats" aria-label="آمار مخاطبین">
      {statistics.map((item) => (
        <div className="stat-card" key={item.id}>
          <div
            className={`stat-icon ${item.color}`}
            aria-hidden="true"
          >
            {item.icon}
          </div>

          <div>
            <span>{item.title}</span>
            <h2>{item.value}</h2>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Stats;
