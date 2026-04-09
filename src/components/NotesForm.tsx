import React, { useState } from 'react';
import './NotesForm.css';
import type { NotesFormProps } from '../domain/NoteType';

export function NotesForm({ onAddNote, isLoading }: NotesFormProps) {
    const [content, setContent] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!content.trim()) {
            setError('Текст заметки не может быть пустым');
            return;
        }

        setError('');
        
        try {
            await onAddNote(content);
            setContent('');
        } catch (error) {
            console.log(error);
            setError('Ошибка при добавлении заметки');
        }
    };

    return (
        <form className="notes-form" onSubmit={handleSubmit}>
            New note
            <div className="form-group">
                <div className="text-input">
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Введите текст заметки..."
                        disabled={isLoading}
                        rows={5}
                    />
                    <button type="submit" disabled={isLoading}>
                    {isLoading ? '🗘' : '🞂'}
                    </button>
                </div>
                {error && <div className="error-message">{error}</div>}
                
            
            </div>
        </form>
    );
};
