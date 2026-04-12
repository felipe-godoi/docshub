export const editorStore = {
  activeDocumentId: undefined as string | undefined,
  activeProjectId: undefined as string | undefined,
  title: "",
  summary: "",
  topic: "",
  bodyMarkdown: "",
  setDraft(input: { title: string; summary: string; topic: string; bodyMarkdown: string }) {
    this.title = input.title;
    this.summary = input.summary;
    this.topic = input.topic;
    this.bodyMarkdown = input.bodyMarkdown;
  },
  reset() {
    this.activeDocumentId = undefined;
    this.title = "";
    this.summary = "";
    this.topic = "";
    this.bodyMarkdown = "";
  }
};
