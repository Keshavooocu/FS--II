function PostPreview({ content }) {
  return (
    <div className="preview">
      <h3>👀 Live Preview</h3>

      <div className="preview-box">
        {content.length > 0 ? (
          content
        ) : (
          <span style={{ color: "gray" }}>
            Your post preview will appear here...
          </span>
        )}
      </div>
    </div>
  );
}

export default PostPreview;