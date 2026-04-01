import type { User } from '@/types/user';
import type { Note, NoteCreate, NoteTag } from '@/types/note';
import { nextServer } from './api';

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export type CheckSessionRequest = {
  success: boolean;
};

export type UpdateName = {
  email: string;
  username: string;
};

const noteOptions = {
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
};

export const fetchNotes = async (
  userQuery: string = '',
  userPage: number = 1,
  userTag?: NoteTag,
): Promise<FetchNotesResponse> => {
  const { data } = await nextServer.get<FetchNotesResponse>('/notes', {
    params: {
      search: userQuery,
      page: userPage,
      tag: userTag,
      perPage: 12,
    },
    ...noteOptions,
  });
  return data;
};

export const fetchNoteById = async (id: Note['id']): Promise<Note> => {
  const { data } = await nextServer.get<Note>(`/notes/${id}`, noteOptions);
  return data;
};

export const createNote = async (note: NoteCreate): Promise<Note> => {
  const { data } = await nextServer.post<Note>('/notes', note, noteOptions);
  return data;
};

export const deleteNote = async (id: Note['id']): Promise<Note> => {
  const { data } = await nextServer.delete<Note>(`/notes/${id}`, noteOptions);
  return data;
};

export const register = async (data: RegisterRequest) => {
  const res = await nextServer.post<User>('/auth/register', data);
  return res.data;
};

export const login = async (data: LoginRequest) => {
  const res = await nextServer.post<User>('/auth/login', data);
  return res.data;
};

export const logout = async () => {
  await nextServer.post('/auth/logout');
};

export const checkSession = async () => {
  const res = await nextServer.get<CheckSessionRequest>('/auth/session');
  return res.data.success;
};

export const getMe = async () => {
  const { data } = await nextServer.get<User>('/users/me');
  return data;
};

export const updateMe = async (data: UpdateName) => {
  const res = await nextServer.patch<User>('/users/me', data);
  return res.data;
};
