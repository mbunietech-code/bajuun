import "../assets/css/back_top.css";

function BackTop() {
  return (
    <button
      className="back-top"
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑
    </button>
  );
}

export default BackTop;