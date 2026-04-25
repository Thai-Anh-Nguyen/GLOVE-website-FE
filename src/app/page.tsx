import TTSForm from '@/components/TTSForm';

export default function Home() {
  return (
    <div className="container">
      <header className="header">
        <h1>GLOVE AI</h1>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          System Version 1.0
        </div>
      </header>

      <main className="main">
        <div className="hero-text">
          <h2>Neural Speech Synthesis</h2>
          <p>
            Transform your text into natural-sounding speech instantly. 
            Powered by advanced ML models.
          </p>
        </div>

        <TTSForm />
      </main>
    </div>
  );
}
