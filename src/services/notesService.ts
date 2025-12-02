// import apiClient from "./apiClient";

// export const fetchNotes = () => apiClient.get("/notes");
// export const createNote = (note: any) => apiClient.post("/notes", note);
// export const updateNote = (id: string, note: any) => apiClient.put(`/notes/${id}`, note);
// export const deleteNote = (id: string) => apiClient.delete(`/notes/${id}`);

export interface Note {
  id: string;
  title: string;
  content: string;
}

export const notesData: Note[] = [
  {
    id: '1',
    title: 'Welcome to Notes App',
    content: 'This is your first note. You can edit or delete it.'
  },
  {
    id: '2',
    title: 'Getting Started',
    content: 'Click the "Add Note" button to create a new note.'
  }
];
