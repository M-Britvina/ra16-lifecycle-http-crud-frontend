export interface Note {
    id: number;
    content: string;
}

export interface NoteFormData {
    content: string;
}


export interface NotesFormProps {
    onAddNote: (content: string) => Promise<void>;
    isLoading: boolean;
}

export interface NoteCardProps {
    note: Note;
    onDelete: (id: number) => Promise<void>;
    isLoading: boolean;
}

export interface NotesListProps {
    notes: Note[];
    onDeleteNote: (id: number) => Promise<void>;
    isLoading: boolean;
}