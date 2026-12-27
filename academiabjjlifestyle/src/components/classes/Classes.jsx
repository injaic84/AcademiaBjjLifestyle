import { useState } from "react";
import PageHeader from "../ui/PageHeader.jsx";
import HeroGrid from "../ui/HeroGrid.jsx";
import { CLASS_HERO, CLASS_INFO } from "../../data/classes";
import "./Classes.css";

const Classes = () => {
  const [selected, setSelected] = useState(0);
  const current = CLASS_INFO[selected];
  const count = CLASS_INFO.length;

  const handleKeyDown = (e) => {
    const next = {
      ArrowRight: (selected + 1) % count,
      ArrowLeft: (selected - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSelected(next);
    document.getElementById(`class-tab-${next}`)?.focus();
  };

  return (
    <>
      <PageHeader title="Our Classes" />
      <HeroGrid items={CLASS_HERO} label="Class photos" />
      <section className="container tab-classes">
        <div
          className="tab-list"
          role="tablist"
          aria-label="Class types"
          onKeyDown={handleKeyDown}
        >
          {CLASS_INFO.map((item, index) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              id={`class-tab-${index}`}
              aria-selected={index === selected}
              aria-controls="class-panel"
              tabIndex={index === selected ? 0 : -1}
              className={index === selected ? "tab-btn active" : "tab-btn"}
              onClick={() => setSelected(index)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div
          className="tab-panel"
          id="class-panel"
          role="tabpanel"
          aria-labelledby={`class-tab-${selected}`}
          tabIndex={0}
        >
          <h2>{current.name}</h2>
          <p>{current.description}</p>
          <p>
            <strong>Instructor:</strong> {current.instructor}
          </p>
          <table className="timetable">
            <caption>{current.name} timetable</caption>
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Time</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(current.timetable).map(([day, times]) => (
                <tr key={day}>
                  <th scope="row">{day}</th>
                  <td>
                    {times.map((time) => (
                      <div key={time}>{time}</div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

export default Classes;
