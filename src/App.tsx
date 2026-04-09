import "./App.css";
import { useState, useCallback, useEffect } from "react";
import { api } from "./api/api";
import type { Note } from "./domain/NoteType";
import NotesList from "./components/NotesList";
import { NotesForm } from "./components/NotesForm";

function App() {  
    const [notes, setNotes] = useState<Note[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadNotes = useCallback(async () => {
            setIsLoading(true);
            setError(null);
        try {
            const data = await api.getAllNotes();
            setNotes(data);
        } catch (error) {
            setError('Не удалось загрузить заметки. Проверьте подключение к серверу.');
            console.error('Ошибка загрузки:', error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleAddNote = async (content: string) => {
        setIsLoading(true);
        setError(null);
        try {
            await api.addNote(content);
            await loadNotes();
        } catch (error) {
            setError('Не удалось добавить заметку');
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteNote = async (id: number) => {
        setIsLoading(true);
        setError(null);
        try {
            await api.deleteNote(id);
            await loadNotes();
        } catch (error) {
            setError('Не удалось удалить заметку');
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const handleRefresh = async () => {
        await loadNotes();
    };

    useEffect(() => {
        loadNotes();
    }, [loadNotes]);

    return (
        <div className="app">
            <header className="app-header">
                <h1>Notes</h1>
                <button 
                    className="refresh-button" 
                    onClick={handleRefresh}
                    disabled={isLoading}
                    aria-label="Обновить список"
                >🗘</button>
            </header>

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            {isLoading && notes.length === 0 ? (
                <div className="loading">
                    <p>Загрузка заметок...</p>
                </div>
            ) : (
                <NotesList 
                    notes={notes} 
                    onDeleteNote={handleDeleteNote} 
                    isLoading={isLoading}
                />
            )}
            <NotesForm onAddNote={handleAddNote} isLoading={isLoading} />
        </div>
    );
}

export default App
