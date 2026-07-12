import platformLimits from "../data/platformLimits";

function ValidationMessage({ content, selectedPlatforms }) {
  if (selectedPlatforms.length === 0) {
    return (
      <div className="validation">
        <h3>✅ Validation</h3>
        <p>Select a platform to check validation.</p>
      </div>
    );
  }

  return (
    <div className="validation">
      <h3>✅ Validation</h3>

      {selectedPlatforms.map((platform) => {
        const limit = platformLimits[platform];

        const remaining = limit - content.length;

        return (
          <div key={platform} className="validation-item">
            {remaining >= 0 ? (
              <p className="success">
                ✔ {platform} : Valid ({remaining} characters remaining)
              </p>
            ) : (
              <p className="error">
                ❌ {platform} : Limit exceeded by {-remaining} characters
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default ValidationMessage;