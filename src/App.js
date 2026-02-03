import { useState } from "react";

function App() {
  const [nestedObjected, setNestedObject] = useState({
    taxi: "Ücret karşılığında yolcu taşımak için lisanslı bir araç",
    food: {
      sushi:
        "Deniz ürünleri ve sebzelerle birlikte sunulan geleneksel bir Japon yemeği",
      apple: {
        Honeycrisp:
          "MAES Bahçe Araştırma Merkezi'nde geliştirilen bir elma çeşidi",
        Fuji: "Tohoku Araştırma İstasyonu'nda yetiştiriciler tarafından geliştirilen bir elma çeşidi",
      },
    },
  });

  return (
    <div style={{ margin: "auto", width: "70%", paddingTop: 40 }}>
      <DisplayNested nestedObjected={nestedObjected} />
    </div>
  );
}

const DisplayNested = ({ nestedObjected, level = 0 }) => {
  return (
    <div style={{ marginLeft: level * 20 }}>
      {Object.entries(nestedObjected).map(([key, value]) => {
        const isObject = value !== null && typeof value === "object";

        return (
          <div key={`${level}-${key}`} style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 700 }}>{key}</div>

            {isObject ? (
              <DisplayNested nestedObjected={value} level={level + 1} />
            ) : (
              <div style={{ marginTop: 4, opacity: 0.85 }}>{value}</div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default App;
