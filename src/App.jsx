
import React, { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [question, setQuestion] = useState('');

  const subjects = [
    'Biology',
    'Chemistry',
    'Physics',
    'Mathematics',
    'English',
    'Aptitude'
  ];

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

            <button onClick={() => alert(
              'AI teaching will be connected in the next development step.'
            )}>
              TEACH ME
            </button>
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
