import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import Card from "../components/Card";
import { drawAPI } from "../services/api";

const AdminPanel = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadResults = async () => {
    try {
      const res = await drawAPI.getHistory();
      setResults(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadResults();
  }, []);

  const runDraw = async () => {
    try {
      setLoading(true);
      const res = await drawAPI.runDraw();
      alert("Draw Generated: " + res.data.numbers);
      loadResults(); // 🔥 refresh list
    } catch (err) {
      alert("Error running draw");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="p-5">
        <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>

        <button
          onClick={runDraw}
          className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
        >
          {loading ? "Running..." : "Run Draw"}
        </button>

        {results.map((item) => (
          <Card key={item.id}>
            <p><b>Numbers:</b> {item.numbers}</p>
            <p><b>Date:</b> {item.date}</p>
          </Card>
        ))}
      </div>
    </MainLayout>
  );
};

export default AdminPanel;