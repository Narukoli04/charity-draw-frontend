import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import Card from "../components/Card";
import LoadingSpinner from "../components/LoadingSpinner";
import { drawAPI } from "../services/api";

const DrawResults = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    try {
      const res = await drawAPI.getHistory();
      setResults(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <LoadingSpinner />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="p-5">
        <h1 className="text-2xl font-bold mb-4">Draw Results</h1>

        {results.length === 0 ? (
          <p>No results yet</p>
        ) : (
          results.map((item) => (
            <Card key={item.id}>
              <p><b>Numbers:</b> {item.numbers}</p>
              <p><b>Date:</b> {item.date}</p>
            </Card>
          ))
        )}
      </div>
    </MainLayout>
  );
};

export default DrawResults;