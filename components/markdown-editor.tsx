"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Bold,
  Italic,
  Link,
  Quote,
  ImageIcon,
  Code,
  Type,
  List,
  ListOrdered,
  Table,
  Undo,
  Redo,
  Maximize,
  HelpCircle,
} from "lucide-react"

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export function MarkdownEditor({ value, onChange, placeholder, className }: MarkdownEditorProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const editorRef = useRef<HTMLDivElement>(null)

  const markdownToHtml = (markdown: string) => {
    return markdown
      .replace(/^### (.*$)/gim, "<h3>$1</h3>")
      .replace(/^## (.*$)/gim, "<h2>$1</h2>")
      .replace(/^# (.*$)/gim, "<h1>$1</h1>")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/`(.*?)`/g, "<code>$1</code>")
      .replace(/^> (.*$)/gim, "<blockquote>$1</blockquote>")
      .replace(/^- (.*$)/gim, "<li>$1</li>")
      .replace(/^(\d+)\. (.*$)/gim, "<li>$1. $2</li>")
      .replace(/\n/g, "<br>")
  }

  const htmlToMarkdown = (html: string) => {
    return html
      .replace(/<h1>(.*?)<\/h1>/g, "# $1")
      .replace(/<h2>(.*?)<\/h2>/g, "## $1")
      .replace(/<h3>(.*?)<\/h3>/g, "### $1")
      .replace(/<strong>(.*?)<\/strong>/g, "**$1**")
      .replace(/<em>(.*?)<\/em>/g, "*$1*")
      .replace(/<code>(.*?)<\/code>/g, "`$1`")
      .replace(/<blockquote>(.*?)<\/blockquote>/g, "> $1")
      .replace(/<li>(.*?)<\/li>/g, "- $1")
      .replace(/<br>/g, "\n")
      .replace(/<[^>]*>/g, "") // Remove any remaining HTML tags
  }

  const executeCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value)
    if (editorRef.current) {
      const markdown = htmlToMarkdown(editorRef.current.innerHTML)
      onChange(markdown)
    }
  }

  const handleInput = () => {
    if (editorRef.current) {
      const markdown = htmlToMarkdown(editorRef.current.innerHTML)
      onChange(markdown)
    }
  }

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== markdownToHtml(value)) {
      editorRef.current.innerHTML = markdownToHtml(value)
    }
  }, [value])

  const toolbarButtons = [
    { icon: Bold, action: () => executeCommand("bold"), title: "Bold" },
    { icon: Italic, action: () => executeCommand("italic"), title: "Italic" },
    {
      icon: Link,
      action: () => {
        const url = prompt("Enter URL:")
        if (url) executeCommand("createLink", url)
      },
      title: "Link",
    },
    { icon: Quote, action: () => executeCommand("formatBlock", "blockquote"), title: "Quote" },
    {
      icon: ImageIcon,
      action: () => {
        const url = prompt("Enter image URL:")
        if (url) executeCommand("insertImage", url)
      },
      title: "Image",
    },
    { icon: Code, action: () => executeCommand("formatBlock", "pre"), title: "Code Block" },
    { icon: Type, action: () => executeCommand("formatBlock", "h2"), title: "Heading" },
    { icon: List, action: () => executeCommand("insertUnorderedList"), title: "Unordered List" },
    { icon: ListOrdered, action: () => executeCommand("insertOrderedList"), title: "Ordered List" },
    {
      icon: Table,
      action: () => {
        const table = "<table><tr><td>Header</td></tr><tr><td>Cell</td></tr></table>"
        executeCommand("insertHTML", table)
      },
      title: "Table",
    },
  ]

  return (
    <div className={`border rounded-md ${isFullscreen ? "fixed inset-4 z-50 bg-background" : ""} ${className}`}>
      {/* Toolbar */}
      <div className="flex items-center gap-1 p-2 border-b bg-muted/50">
        {toolbarButtons.map((button, index) => (
          <Button
            key={index}
            variant="ghost"
            size="sm"
            onClick={button.action}
            title={button.title}
            className="h-8 w-8 p-0"
          >
            <button.icon className="h-4 w-4" />
          </Button>
        ))}

        <div className="flex-1" />

        <Button variant="ghost" size="sm" onClick={() => executeCommand("undo")} title="Undo" className="h-8 w-8 p-0">
          <Undo className="h-4 w-4" />
        </Button>

        <Button variant="ghost" size="sm" onClick={() => executeCommand("redo")} title="Redo" className="h-8 w-8 p-0">
          <Redo className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsFullscreen(!isFullscreen)}
          title="Fullscreen"
          className="h-8 w-8 p-0"
        >
          <Maximize className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            alert(
              "Markdown Editor Help:\n\n• Select text and use toolbar buttons for formatting\n• Bold: **text**\n• Italic: *text*\n• Headings: # ## ###\n• Lists: - or 1.\n• Quotes: >\n• Code: `code`",
            )
          }}
          title="Help"
          className="h-8 w-8 p-0"
        >
          <HelpCircle className="h-4 w-4" />
        </Button>
      </div>

      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        className={`p-3 outline-none ${isFullscreen ? "min-h-[calc(100vh-8rem)]" : "min-h-[300px]"} prose prose-sm max-w-none`}
        style={{
          whiteSpace: "pre-wrap",
          wordWrap: "break-word",
        }}
        suppressContentEditableWarning={true}
        dangerouslySetInnerHTML={{
          __html: markdownToHtml(value) || `<span style="color: #9ca3af;">${placeholder || "Start typing..."}</span>`,
        }}
      />
    </div>
  )
}
