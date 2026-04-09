import './NotesList.css';
import { NoteCard } from './NoteCard';
import type { NotesListProps } from '../domain/NoteType';

export function NotesList({ notes, onDeleteNote, isLoading }: NotesListProps) {
    return (
        <div className="notes-list">
            {notes.map((note) => (
                <NoteCard
                    key={note.id}
                    note={note}
                    onDelete={onDeleteNote}
                    isLoading={isLoading}
                />
            ))}
        </div>
    );
};

export default NotesList;
