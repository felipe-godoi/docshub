interface BaseFieldOptions {
  label: string;
  hint?: string;
}

interface TextFieldOptions extends BaseFieldOptions {
  name: string;
  value?: string;
  placeholder?: string;
  required?: boolean;
  attrs?: string;
}

interface TextareaFieldOptions extends BaseFieldOptions {
  name: string;
  value?: string;
  placeholder?: string;
  rows?: number;
  attrs?: string;
}

interface SelectFieldOptions extends BaseFieldOptions {
  name: string;
  options: string[];
  attrs?: string;
}

export function renderTextField({
  label,
  hint,
  name,
  value = "",
  placeholder = "",
  required = false,
  attrs = ""
}: TextFieldOptions): string {
  return `
    <label class="ui-field">
      <span class="ui-field__label">${label}</span>
      ${hint ? `<span class="ui-field__hint">${hint}</span>` : ""}
      <input class="ui-input" name="${name}" value="${value}" placeholder="${placeholder}" ${required ? "required" : ""} ${attrs} />
    </label>
  `;
}

export function renderTextareaField({
  label,
  hint,
  name,
  value = "",
  placeholder = "",
  rows = 4,
  attrs = ""
}: TextareaFieldOptions): string {
  return `
    <label class="ui-field">
      <span class="ui-field__label">${label}</span>
      ${hint ? `<span class="ui-field__hint">${hint}</span>` : ""}
      <textarea class="ui-textarea" name="${name}" rows="${rows}" placeholder="${placeholder}" ${attrs}>${value}</textarea>
    </label>
  `;
}

export function renderSelectField({
  label,
  hint,
  name,
  options,
  attrs = ""
}: SelectFieldOptions): string {
  return `
    <label class="ui-field">
      <span class="ui-field__label">${label}</span>
      ${hint ? `<span class="ui-field__hint">${hint}</span>` : ""}
      <select class="ui-select" name="${name}" ${attrs}>
        ${options.map((option) => `<option>${option}</option>`).join("")}
      </select>
    </label>
  `;
}
