import React from "react";

const QuoteCard = ({ quote, onRefresh }) => {
  return (
    <div style={styles.card}>
      {/* Quote */}
      <div style={styles.quote}>“{quote.content}”</div>

      {/* Author */}
      <div style={styles.author}>— {quote.author}</div>

      {/* Footer */}
      <div style={styles.footer}>
        <span>Length: {quote.length}</span>
        <button style={styles.button} onClick={() => onRefresh()}>
          Get Random
        </button>
        <span>{quote.dateAdded}</span>
      </div>
    </div>
  );
};

export default QuoteCard;

/* Styles */
const styles = {
  card: {
    width: "360px",
    padding: "24px",
    marginInline: "auto",
    borderRadius: "18px",
    background: "linear-gradient(135deg, #1e293b, #0f172a)",
    color: "#e2e8f0",
    fontFamily: "sans-serif",
    boxShadow: "0 15px 35px rgba(0,0,0,0.4)",
    position: "relative",
  },
  quote: {
    fontSize: "18px",
    lineHeight: "1.6",
    marginBottom: "20px",
    position: "relative",
  },
  author: {
    fontWeight: "bold",
    color: "#38bdf8",
    marginBottom: "15px",
  },
  tags: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    marginBottom: "15px",
  },
  tag: {
    background: "#334155",
    padding: "4px 10px",
    borderRadius: "999px",
    fontSize: "12px",
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "12px",
    color: "#94a3b8",
  },
  button: {
    padding: "8px 16px",
    borderRadius: "8px",
    border: "1px solid #000",
    backgroundColor: "purple",
    cursor: "pointer",
  },
};
