import type { Note } from '../domain/NoteType';
import { ApiError } from '../domain/ApiError';

const API_URL = 'http://localhost:7070/notes';

const handleResponse = async <T>(response: Response): Promise<T> => {
    if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`;
        errorMessage = await response.text() || errorMessage;
        throw new ApiError(errorMessage);
    }
    
    if (response.status === 204) {
        return {} as T;
    }
    
    return await response.json();
};

export const api = {
    getAllNotes: async (): Promise<Note[]> => {
        try {
            const response = await fetch(API_URL, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                },
            });
            
            return await handleResponse<Note[]>(response);
        } catch (error) {
            if (error instanceof ApiError) throw error;
            
            if (error instanceof TypeError && error.message === 'Failed to fetch') {
                throw new ApiError('Не удалось подключиться к серверу. Проверьте, запущен ли бэкенд на http://localhost:7070');
            }
            
            throw new ApiError('Неизвестная ошибка при загрузке заметок');
        }
    },

    addNote: async (content: string): Promise<Note> => {
        try {
            const newNote = {
                id: Date.now(),
                content: content.trim(),
            };
            
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify(newNote),
            });
            
            return await handleResponse<Note>(response);
        } catch (error) {
            if (error instanceof ApiError) {
                throw error;
            }
            if (error instanceof TypeError && error.message === 'Failed to fetch') {
                throw new ApiError('Не удалось подключиться к серверу. Проверьте, запущен ли бэкенд');
            }
        
            throw new ApiError('Не удалось добавить заметку');
        }
    },

    deleteNote: async (id: number): Promise<void> => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                },
            });
            
            await handleResponse<void>(response);
        } catch (error) {
            if (error instanceof ApiError) {
                throw error;
            }
            if (error instanceof TypeError && error.message === 'Failed to fetch') {
                throw new ApiError('Не удалось подключиться к серверу. Проверьте, запущен ли бэкенд');
            }
        
            throw new ApiError('Не удалось удалить заметку');
        }
    },
};