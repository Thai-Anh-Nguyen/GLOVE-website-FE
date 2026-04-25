'use client';

import { useState } from 'react';

export default function TTSForm() {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsLoading(true);
    setError(null);
    setAudioUrl(null);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const response = await fetch(`${apiUrl}/api/v1/tts/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate speech. Please try again.');
      }

      // We get the audio file as a blob
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-panel tts-form">
      <form onSubmit={handleSubmit} className="input-group">
        <label htmlFor="text-input">Enter text to synthesize</label>
        <textarea
          id="text-input"
          className="textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Hello world! How are you doing today?"
          disabled={isLoading}
        />
        
        {error && <div className="error-msg">{error}</div>}

        <button 
          type="submit" 
          className="btn-primary"
          disabled={isLoading || !text.trim()}
          style={{ marginTop: '1rem' }}
        >
          {isLoading ? (
            <span>Processing...</span>
          ) : (
            <span>Generate Speech</span>
          )}
        </button>
      </form>

      {audioUrl && (
        <div className="audio-player-container">
          <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'block' }}>
            Generated Audio
          </label>
          <audio controls src={audioUrl} autoPlay />
        </div>
      )}
    </div>
  );
}
