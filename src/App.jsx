
import React, { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const subjects = [
    'Biology',
    'Chemistry',
    'Physics',
    'Mathematics',
    'English',
    'Aptitude'
  ];

  async function teachMe() {
    if (!question.trim()) {
      setError('Please enter a topic first.');
      return;
    }

    setLoading(true);
    setError('');
    setAnswer('');

    try {
      const response = await fetch('/api/teach', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ topic: question })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Teaching failed.');
      }

      setAnswer(data.answer);
    } catch (err) {
      setError(err.message || 'Connection failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🏆 FOCUS 🏆</h1>
        <p>Your AI Learning Partner</p>
      </header>

      <nav className="navigation">
        {['Home', 'Teach Me', 'Practice', 'Progress'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={activeTab === tab ? 'active' : ''}
          >
            {tab}
          </button>
        ))}
      </nav>

      <main>
        {activeTab === 'Home' && (
          <>
            <section className="welcome">
              <h2>Welcome to FOCUS!</h2>
              <p>Learn deeply. Remember longer. Achieve more.</p>
            </section>

            <h2>Choose Your Subject</h2>

            <div className="subjects">
              {subjects.map(subject => (
                <button
                  key={subject}
                  onClick={() => {
                    setActiveTab('Teach Me');
                    setQuestion(subject);
                  }}
                >
                  {subject}
                </button>
              ))}
            </div>
          </>
        )}

        {activeTab === 'Teach Me' && (
          <section className="learning">
            <h2>📚 TEACH ME</h2>
            <p>Enter a topic you want to understand.</p>

            <input
              value={question}
              onChange={e => setQuestion(e.target.value)}
              placeholder="Example: Photosynthesis"
            />

            <button onClick={teachMe} disabled={loading}>
              {loading ? 'TEACHING...' : 'TEACH ME'}
            </button>

            {error && <p className="error">{error}</p>}

            {answer && (
              <article className="answer">
                <h3>FOCUS AI Explanation</h3>
                <div className="answer-text">{answer}</div>
              </article>
            )}
          </section>
        )}

        {activeTab === 'Practice' && (
          <section>
            <h2>📝 Practice</h2>
            <p>Entrance examination practice is coming soon.</p>
          </section>
        )}

        {activeTab === 'Progress' && (
          <section>
            <h2>📊 My Progress</h2>
            <p>Your learning progress will appear here.</p>
          </section>
        )}
      </main>

      <footer>
        <p>FOCUS © 2026 | Learn with purpose.</p>
      </footer>
    </div>
  );
}

