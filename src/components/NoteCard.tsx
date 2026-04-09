import './NoteCard.css';
import type { NoteCardProps } from '../domain/NoteType';

export function NoteCard({ note, onDelete, isLoading }: NoteCardProps) {
    const handleDelete = async () => {
        try {
            await onDelete(note.id);
        } catch (error) {
            console.error('Ошибка при удалении:', error);
        }
    };

    return (
        <div className="note-card">
            <div className="note-content">
                <p>{note.content}</p>
            </div>
            <button 
                className="delete-button"
                onClick={handleDelete}
                disabled={isLoading}
                aria-label="Удалить заметку"
            >×</button>
        </div>
    );
};
