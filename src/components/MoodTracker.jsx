import React, { useState } from 'react';
import '../css/MoodTracker.css';

export default function MoodTracker() {
    //happy / sad / neutral
    const [mood, setMood] = useState('neutral');
    const [comment, setComment] = useState('');
    const [moodHistory, setMoodHistory] = useState([]);
    

    const handleMoodChange = (newMood) => {
        setMood(newMood);
        setMoodHistory([...moodHistory, { mood: newMood, comment, timestamp: new Date() }]);
        setComment('');
        document.body.style.backgroundColor =
            newMood === 'happy😊' ? '#7aed7cff' :
            newMood === 'sad😢' ? '#be4141ff' :
            '#8a8989ff';
    };
    const handleCommentChange = (e) => {
        setComment(e.target.value);
    };
    return (
        <div className="mood-tracker">
            <h2>Current Mood: {mood}</h2>
            <button onClick={() => handleMoodChange('happy😊')}>Happy</button>
            <button onClick={() => handleMoodChange('sad😢')}>Sad</button>
            <button onClick={() => handleMoodChange('neutral😐')}>Neutral</button>
            <input
                type="text"
                value={comment}
                onChange={handleCommentChange}
                placeholder="What's about your mood?"
            />
            <h3>Mood History:</h3>
            <ul>
                {moodHistory.map((entry, index) => (
                    <li key={index}>
                        {entry.mood} at {entry.timestamp.toLocaleTimeString()}
                        {entry.comment && <p>Comment: {entry.comment}</p>}
                    </li>
                ))}
            </ul>
        </div>
    );
    
}