// src/components/AiChatPage.jsx

import { useState } from "react";
import client from "../api/client";

export default function AiChatPage() {

  const [question, setQuestion] =
    useState("");

  const [answer, setAnswer] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  async function handleAsk(e) {

    e.preventDefault();

    if (!question.trim()) return;

    setLoading(true);
    setError("");
    setAnswer("");

    try {

      const res = await client.post(
        "/ai/ask",
        { question }
      );

      setAnswer(res.data.answer);

    } catch (err) {

      setError(
        err.response?.data?.detail ||
        "Something went wrong"
      );

    } finally {

      setLoading(false);
    }
  }

  return (

    <div className="ai-wrapper">

      {/* BACKGROUND GLOW */}

      <div className="ai-glow ai-glow-1"></div>
      <div className="ai-glow ai-glow-2"></div>

      <div className="ai-container">

        {/* HEADER */}

        <div className="ai-header">

          <div className="ai-badge">
            ✨ Powered by Gemini AI
          </div>

          <h1 className="ai-title">
            AI Study Assistant
          </h1>

          <p className="ai-subtitle">
            Ask questions about Python,
            React, FastAPI, Machine Learning,
            Full Stack Development and more.
          </p>

        </div>

        {/* CHAT CARD */}

        <div className="ai-card">

          <form onSubmit={handleAsk}>

            <div className="ai-input-box">

              <textarea
                className="ai-textarea"
                placeholder="Ask anything about programming..."
                value={question}
                onChange={(e) =>
                  setQuestion(e.target.value)
                }
                maxLength={1000}
              />

              <div className="ai-bottom-row">

                <span className="ai-count">
                  {question.length}/1000
                </span>

                <button
                  type="submit"
                  className="ai-btn"
                  disabled={
                    loading ||
                    !question.trim()
                  }
                >

                  {loading
                    ? "Thinking..."
                    : "Ask Gemini"}

                </button>

              </div>

            </div>

          </form>

          {/* ERROR */}

          {error && (

            <div className="ai-error">
              {error}
            </div>
          )}

          {/* ANSWER */}

          {answer && (

            <div className="ai-response">

              <div className="ai-response-header">

                <div className="ai-avatar">
                  🤖
                </div>

                <div>

                  <h3>
                    Gemini AI
                  </h3>

                  <p>
                    AI Response
                  </p>

                </div>

              </div>

              <div className="ai-response-text">
                {answer}
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}