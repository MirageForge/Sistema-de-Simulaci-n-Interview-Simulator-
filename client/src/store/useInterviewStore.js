import { create } from 'zustand';
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });

export const useInterviewStore = create((set, get) => ({
  interviewId: null,
  interviewRecord: null,
  messages: [],
  isTyping: false,
  error: null,
  liveEvaluation: null, // Mantiene la última evaluación

  startInterview: async (config) => {
    set({ isTyping: true, error: null });
    try {
      const res = await api.post('/interviews', config);
      set({ 
        interviewId: res.data.interview._id, 
        interviewRecord: res.data.interview,
        messages: [res.data.firstMessage],
        isTyping: false 
      });
      return res.data.interview._id;
    } catch (err) {
      set({ error: err.message, isTyping: false });
    }
  },

  sendMessage: async (content) => {
    const { interviewId, messages } = get();
    if (!interviewId) return;

    // Agregar mensaje localmente inmediato
    const tempUserMsg = { _id: Date.now(), role: 'user', content };
    set({ messages: [...messages, tempUserMsg], isTyping: true, error: null });

    try {
      const res = await api.post(`/interviews/${interviewId}/messages`, { content });
      
      // Actualizar mensajes con la respuesta del servidor (evaluación y nueva pregunta)
      // La API asume devolver { evaluation, nextMessage, directorDecision }
      set((state) => {
        // Encontrar el mensaje temporal del usuario y actualizarlo (con la evaluación)
        const updatedMessages = state.messages.map(msg => 
          msg._id === tempUserMsg._id ? { ...msg, evaluation: res.data.evaluation } : msg
        );
        return {
          messages: [...updatedMessages, res.data.nextMessage],
          liveEvaluation: res.data.evaluation,
          isTyping: false
        };
      });
    } catch (err) {
      set({ error: err.message, isTyping: false });
    }
  },

  loadInterview: async (id) => {
    try {
      const res = await api.get(`/interviews/${id}`);
      set({
        interviewId: res.data.interview._id,
        interviewRecord: res.data.interview,
        messages: res.data.messages,
        error: null
      });
    } catch (err) {
      set({ error: err.message });
    }
  }
}));
