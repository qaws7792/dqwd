import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { useEffect, useCallback } from "react"

interface TiptapEditorProps {
  content: string
  onUpdate: (text: string) => void
  placeholder?: string
  autoFocus?: boolean
  className?: string
  style?: React.CSSProperties
  onBoldActiveChange?: (active: boolean) => void
  onItalicActiveChange?: (active: boolean) => void
  editorRef?: React.MutableRefObject<ReturnType<typeof useEditor> | null>
}

export function TiptapEditor({
  content,
  onUpdate,
  placeholder = "",
  autoFocus = false,
  className = "",
  style,
  editorRef,
}: TiptapEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: false,
        codeBlock: false,
        blockquote: false,
        bulletList: false,
        orderedList: false,
        listItem: false,
        horizontalRule: false,
      }),
    ],
    content: content || "",
    autofocus: autoFocus ? "end" : false,
    editorProps: {
      attributes: {
        class: `tiptap-editor outline-none ${className}`,
        style: style
          ? Object.entries(style)
              .map(
                ([k, v]) =>
                  `${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}:${v}`
              )
              .join(";")
          : "",
        "data-placeholder": placeholder,
      },
    },
    onUpdate: ({ editor }) => {
      onUpdate(editor.getText())
    },
  })

  useEffect(() => {
    if (editorRef) {
      editorRef.current = editor
    }
  }, [editor, editorRef])

  // Sync content from outside only if it's a reset (empty string)
  useEffect(() => {
    if (editor && content === "" && editor.getText() !== "") {
      editor.commands.clearContent()
    }
  }, [editor, content])

  return <EditorContent editor={editor} />
}

export function useTiptapControls(
  editorRef: React.MutableRefObject<ReturnType<typeof useEditor> | null>
) {
  const toggleBold = useCallback(() => {
    editorRef.current?.chain().focus().toggleBold().run()
  }, [editorRef])

  const toggleItalic = useCallback(() => {
    editorRef.current?.chain().focus().toggleItalic().run()
  }, [editorRef])

  const isBoldActive = useCallback(() => {
    return editorRef.current?.isActive("bold") ?? false
  }, [editorRef])

  const isItalicActive = useCallback(() => {
    return editorRef.current?.isActive("italic") ?? false
  }, [editorRef])

  const focus = useCallback(() => {
    editorRef.current?.commands.focus()
  }, [editorRef])

  return { toggleBold, toggleItalic, isBoldActive, isItalicActive, focus }
}
