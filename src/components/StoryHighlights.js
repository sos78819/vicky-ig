import React from 'react';
import './StoryHighlights.css';

export default function StoryHighlights({ highlights }) {
  return (
    <div className="highlights">
      {highlights.filter(h => h.label).map((h) => (
        <button key={h.id} className="highlight-item">
          <div className="highlight-ring">
            <div
            className="highlight-circle"
            style={h.image
              ? { backgroundImage: `url(${h.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }
              : { background: h.color }
            }
          />
          </div>
          {h.label && <span className="highlight-label">{h.label}</span>}
        </button>
      ))}
    </div>
  );
}
