
import React, { useState, useEffect } from "react";

const CreateQuestion = ({ question, answer, defaultOpen = false, id }) => {
  const [open, setOpen] = useState(defaultOpen);

  useEffect(() => {
    if (open && id) {
      const el = document.getElementById(id);

      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [open, id]);

  return (
    <div id={id} className={`question-card ${open ? "open" : ""}`}>
      <button
        className="question-header"
        onClick={() => setOpen(!open)}
      >
        <span>{question}</span>
        <span className="icon">{open ? "−" : "+"}</span>
      </button>

      <div className="question-content">
        <div className="question-content-inner">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
};

export default CreateQuestion;
