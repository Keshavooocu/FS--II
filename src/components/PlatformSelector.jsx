function PlatformSelector({ selectedPlatforms, handlePlatformChange }) {
  return (
    <div className="platform-section">
      <h3>Select Platforms</h3>

      <label>
        <input
          type="checkbox"
          value="Twitter"
          checked={selectedPlatforms.includes("Twitter")}
          onChange={handlePlatformChange}
        />
        Twitter (280)
      </label>

      <label>
        <input
          type="checkbox"
          value="LinkedIn"
          checked={selectedPlatforms.includes("LinkedIn")}
          onChange={handlePlatformChange}
        />
        LinkedIn (3000)
      </label>

      <label>
        <input
          type="checkbox"
          value="Instagram"
          checked={selectedPlatforms.includes("Instagram")}
          onChange={handlePlatformChange}
        />
        Instagram (2200)
      </label>

      <label>
        <input
          type="checkbox"
          value="Facebook"
          checked={selectedPlatforms.includes("Facebook")}
          onChange={handlePlatformChange}
        />
        Facebook (63206)
      </label>
    </div>
  );
}

export default PlatformSelector;