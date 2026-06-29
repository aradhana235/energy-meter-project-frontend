
import { useEffect, useState } from "react";

export default function MetersPage() {
  const [meters, setMeters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/devices")
      .then((res) => res.json())
      .then((data) => {
        setMeters(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
       fetchData(); // initial call

  const id = setInterval(fetchData, 5000); // ⬅️ 5 sec update

  return () => clearInterval(id);
  }, []);

  return (
    <div>
      <h1 style={{ color: "white" }}>Meters</h1>

      {loading && <p>Loading...</p>}

      {!loading &&
        meters.map((meter) => (
          <div
            key={meter.id}
            style={{
              background: "#0f172a",
              padding: 16,
              borderRadius: 12,
              marginBottom: 12,
            }}
          >
            <h3>{meter.name}</h3>
            <p>{meter.type}</p>
          </div>
        ))}
    </div>
  );
}