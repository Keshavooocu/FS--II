import { useState } from "react";

import PlatformSelector from "./PlatformSelector";
import CharacterCounter from "./CharacterCounter";
import ValidationMessage from "./ValidationMessage";
import PostPreview from "./PostPreview";

function PostComposer() {
  const [content, setContent] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);

  function handlePlatformChange(e) {
    const platform = e.target.value;

    if (e.target.checked) {
      setSelectedPlatforms([...selectedPlatforms, platform]);
    } else {
      setSelectedPlatforms(
        selectedPlatforms.filter((item) => item !== platform)
      );
    }
  }

  function handlePublish() {
    if (selectedPlatforms.length === 0) {
      alert("Please select at least one platform.");
      return;
    }

    if (content.trim() === "") {
      alert("Post cannot be empty.");
      return;
    }

    alert("🎉 Post Published Successfully!");
  }

  return (
    <div className="composer">

      <h2>📝 Compose Your Post</h2>

      <textarea
        placeholder="Write something amazing..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <PlatformSelector
        selectedPlatforms={selectedPlatforms}
        handlePlatformChange={handlePlatformChange}
      />

      <CharacterCounter
        content={content}
        selectedPlatforms={selectedPlatforms}
      />

      <ValidationMessage
        content={content}
        selectedPlatforms={selectedPlatforms}
      />

      <PostPreview content={content} />

      <button onClick={handlePublish}>
        🚀 Publish Post
      </button>

    </div>
  );
}

export default PostComposer;