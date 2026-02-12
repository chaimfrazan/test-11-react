import Header from "../header/header";
import "./Terorits.css";
import data from "./terrorists_data.json";
import { useState } from "react";

function Terorist() {
  const [form, setForm] = useState({
    name: "",
    selected: "",
    filter: "",
  });

  function filterTerrorists() {
    return data.filter((d) => {
      if (d.name.includes(form.name) && d.status === form.selected) {
        return d;
      }
      if (d.status === form.selected) {
        return d
      }
      if (form.filter === d.status['quiet'] && d.imageUrl && map()) {
        return d;
      }
    });
  }

  const filterdTerrorists = filterTerrorists();

  return (
    <div className="main">
      <h2>Threat Actor Database</h2>
      <Header form={form} setForm={setForm} />
      <table className="table">
        <thead className="tableHeader">
          <tr>
            <th>Name</th>
            <th>Organization</th>
            <th>Attacks</th>
            <th>Status</th>
            <th>Summary</th>
          </tr>
        </thead>
        <tbody>
          {filterdTerrorists.map((d, i) => (
            <tr key={i}>
              <td>
                <img src={`${d.imageUrl}`} alt="" />
              </td>
              <td className="name">{d.name}</td>
              <td className="org">{d.organization}</td>
              <td className="attack">Attack {d.attacksCount}</td>
              <td className="status">{d.status}</td>
              <td className="relativ">{d.relationToIsraelSummary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Terorist;
