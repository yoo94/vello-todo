import { Note } from '../types';

const STORAGE_KEY = 'notes';

export const saveNote = (domain: string, note: Note) => {
    const notes = getNotes(domain);
    notes.push(note);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
};

export const getNotes = (domain: string): Note[] => {
    const notes = localStorage.getItem(STORAGE_KEY);
    return notes ? JSON.parse(notes).filter((note: Note) => note.domain === domain) : [];
};

export const clearNotes = (domain: string) => {
    const notes = getNotes(domain);
    const filteredNotes = notes.filter((note: Note) => note.domain !== domain);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredNotes));
};

export const deleteNote = (domain: string, noteId: string) => {
    const allNotes = localStorage.getItem(STORAGE_KEY);
    if (allNotes) {
        const notes = JSON.parse(allNotes);
        const filteredNotes = notes.filter((note: Note) => !(note.domain === domain && note.id === noteId));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredNotes));
    }
};

export const deleteMultipleNotes = (domain: string, noteIds: string[]) => {
    const allNotes = localStorage.getItem(STORAGE_KEY);
    if (allNotes) {
        const notes = JSON.parse(allNotes);
        const filteredNotes = notes.filter((note: Note) => !(note.domain === domain && noteIds.includes(note.id)));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredNotes));
    }
};