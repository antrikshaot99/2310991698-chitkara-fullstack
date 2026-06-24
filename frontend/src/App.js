import { useState } from "react";
import "./App.css";

import TreeView from "./components/TreeView";
import { analyzeHierarchy } from "./services/api";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const data = input
        .split(/\r?\n/)
        .map((x) => x.trim())
        .filter(Boolean);

      const response =
        await analyzeHierarchy({ data });

      setResult(response);
    } catch (err) {
      alert("API Error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadSample = () => {
    setInput(
`A->B
A->C
B->D
C->E
E->F`
    );
  };

  return (
    <div className="container">

      <h1>
        Hierarchy Analyzer
      </h1>

      <p>
        Enter one edge per line
      </p>

      <textarea
        value={input}
        onChange={(e) =>
          setInput(e.target.value)
        }
        placeholder={`A->B
A->C
B->D`}
      />

      <div className="buttons">

        <button
          onClick={handleSubmit}
        >
          Analyze
        </button>

        <button
          onClick={loadSample}
          className="secondary"
        >
          Sample Input
        </button>

      </div>

      {loading && (
        <p>Loading...</p>
      )}

      {result && (
        <div className="results">

          <div className="card">
            <h2>Summary</h2>

            <p>
              Trees:
              {" "}
              {result.summary.total_trees}
            </p>

            <p>
              Cycles:
              {" "}
              {result.summary.total_cycles}
            </p>

            <p>
              Largest Root:
              {" "}
              {result.summary.largest_tree_root}
            </p>
          </div>

          {result.hierarchies.map(
            (item, index) => (
              <div
                key={index}
                className="card"
              >
                <h3>
                  Root:
                  {" "}
                  {item.root}
                </h3>

                {item.has_cycle ? (
                  <p>
                    Cycle Detected
                  </p>
                ) : (
                  <>
                    <p>
                      Depth:
                      {" "}
                      {item.depth}
                    </p>

                    <TreeView
                      tree={item.tree}
                    />
                  </>
                )}
              </div>
            )
          )}

          <div className="card">
            <h3>
              Invalid Entries
            </h3>

            <pre>
              {JSON.stringify(
                result.invalid_entries,
                null,
                2
              )}
            </pre>
          </div>

          <div className="card">
            <h3>
              Duplicate Edges
            </h3>

            <pre>
              {JSON.stringify(
                result.duplicate_edges,
                null,
                2
              )}
            </pre>
          </div>

        </div>
      )}
    </div>
  );
}

export default App;