import platformLimits from "../data/platformLimits";

function CharacterCounter({ content, selectedPlatforms }) {
  return (
    <div className="counter">
      <h3>📊 Character Counter</h3>

      {selectedPlatforms.length === 0 ? (
        <p>Select a platform to see the character count.</p>
      ) : (
        selectedPlatforms.map((platform) => (
          <div
            key={platform}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px",
              marginBottom: "10px",
              background: "#eef2ff",
              borderRadius: "8px",
            }}
          >
            <span
              style={{
                fontWeight: "bold",
                color: "#111827",
              }}
            >
              {platform}
            </span>

            <span
              style={{
                fontWeight: "bold",
                color: "#2563eb",
              }}
            >
              {content.length} / {platformLimits[platform]}
            </span>
          </div>
        ))
      )}
    </div>
  );
}

export default CharacterCounter;