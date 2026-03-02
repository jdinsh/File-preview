declare module '*.module.css' {
  const classes: Record<string, string>;
  export default classes;
}

declare module 'docx-preview' {
  export function renderAsync(
    data: ArrayBuffer | Blob,
    bodyContainer: HTMLElement,
    styleContainer?: HTMLElement | null,
    options?: Record<string, unknown>
  ): Promise<void>;
}
