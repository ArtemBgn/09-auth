import { cookies } from 'next/headers';
import { nextServer } from './api';
import { User } from '@/types/user';
import { FetchNotesResponse } from './clientApi';
import { Note, NoteTag } from '@/types/note';

export interface SessionResponse {
  headers: {
    'set-cookie'?: string[];
  };
  status: number;
}
export const fetchNotes = async (
  userQuery: string = '',
  userPage: number = 1,
  userTag?: NoteTag,
): Promise<FetchNotesResponse> => {
  const cookieStore = await cookies();
  const allCookies = cookieStore.toString();

  const { data } = await nextServer.get<FetchNotesResponse>('/notes', {
    params: {
      search: userQuery,
      page: userPage,
      tag: userTag,
      perPage: 12,
    },
    headers: {
      Cookie: allCookies,
    },
  });
  return data;
};

export const fetchNoteById = async (id: Note['id']): Promise<Note> => {
  const cookieStore = await cookies();
  const allCookies = cookieStore.toString();
  const { data } = await nextServer.get<Note>(`/notes/${id}`, {
    headers: {
      Cookie: allCookies,
    },
  });
  return data;
};

export const getMe = async (): Promise<User> => {
  const cookieStore = await cookies();
  const allCookies = cookieStore.toString();

  const { data } = await nextServer.get<User>('/users/me', {
    headers: {
      Cookie: allCookies,
    },
  });
  return data;
};

export const checkServerSession = async (): Promise<SessionResponse> => {
  const cookieStore = await cookies();
  const res = await nextServer.get('/auth/session', {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });

  return res;
};
