import { useRef } from "react";
import Editor from "@monaco-editor/react";

const THEME = {
  base: "vs-dark",
  inherit: true,
  rules: [
    { token: "comment", foreground: "64748b", fontStyle: "italic" },
    { token: "keyword", foreground: "7dd3fc" },
    { token: "string", foreground: "6ee7b7" },
    { token: "number", foreground: "fcd34d" },
    { token: "type", foreground: "94a3b8" },
    { token: "function", foreground: "e2e8f0" },
  ],
  colors: {
    "editor.background": "#0c0f14",
    "editor.foreground": "#e2e8f0",
    "editor.lineHighlightBackground": "#12161d",
    "editor.selectionBackground": "#38bdf840",
    "editorCursor.foreground": "#38bdf8",
    "editorLineNumber.foreground": "#475569",
    "editorLineNumber.activeForeground": "#94a3b8",
    "editorIndentGuide.background": "#1a1f28",
    "editorWidget.background": "#12161d",
    "editorWidget.border": "#252b36",
  },
};

let registered = false;

function ensureTheme(monaco) {
  if (registered) return;
  monaco.editor.defineTheme("coderoom", THEME);
  registered = true;
}

export default function CodeEditor({ value, onChange, language = "javascript" }) {
  const editorRef = useRef(null);

  return (
    <div className="flex-1 min-h-0 overflow-hidden">
      <Editor
        height="100%"
        language={language}
        value={value}
        onChange={(val) => onChange(val || "")}
        theme="coderoom"
        beforeMount={ensureTheme}
        onMount={(editor, monaco) => {
          ensureTheme(monaco);
          monaco.editor.setTheme("coderoom");
          editorRef.current = editor;
          editor.focus();
        }}
        options={{
          fontSize: 14,
          fontFamily: "var(--font-mono)",
          fontLigatures: true,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          lineNumbers: "on",
          renderLineHighlight: "line",
          tabSize: 2,
          wordWrap: "on",
          automaticLayout: true,
          padding: { top: 16, bottom: 16 },
          scrollbar: { verticalScrollbarSize: 8, horizontalScrollbarSize: 8 },
          quickSuggestions: true,
          bracketPairColorization: { enabled: true },
          cursorBlinking: "smooth",
          smoothScrolling: true,
          lineHeight: 22,
        }}
      />
    </div>
  );
}
