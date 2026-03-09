import { create } from "zustand";

const useFormStore = create((set) => ({
  schema: null,
  previousSchema: null,
  conversationId: null,

  setSchema: (newSchema) =>
    set((state) => ({
      previousSchema: state.schema,
      schema: newSchema
    })),

  setConversationId: (id) =>
    set(() => ({
      conversationId: id
    }))
}));

export default useFormStore;