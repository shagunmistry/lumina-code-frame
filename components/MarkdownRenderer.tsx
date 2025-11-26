import React from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

interface MarkdownRendererProps {
  content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
}) => {
  // Split content by code blocks (```language ... ```)
  const parts = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="text-xs text-gray-300 space-y-2 w-full">
      {parts.map((part, index) => {
        // Check for code block
        if (part.startsWith("```") && part.endsWith("```")) {
          // Extract content and language
          // Match ```language\ncontent```
          const match = part.match(/^```(\w+)?\n([\s\S]*?)```$/);
          if (match) {
            const language = match[1] || "text";
            const code = match[2];
            return (
              <div
                key={index}
                className="rounded-md overflow-hidden my-3 border border-white/10 w-full"
              >
                <SyntaxHighlighter
                  language={language}
                  style={atomOneDark}
                  PreTag="div"
                  customStyle={{
                    margin: 0,
                    padding: "1rem",
                    background: "rgba(0,0,0,0.3)",
                    fontSize: "0.75rem", // text-xs equivalent-ish
                    lineHeight: "1.5",
                  }}
                  wrapLongLines={true}
                >
                  {code.trim()}
                </SyntaxHighlighter>
              </div>
            );
          }
          // Fallback if regex fails but it looked like a code block
          return <pre key={index}>{part}</pre>;
        }

        // Regular text rendering
        return <div key={index} className="w-full">{renderBlockText(part)}</div>;
      })}
    </div>
  );
};

const renderBlockText = (text: string) => {
  // Split into lines to handle paragraphs and lists
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    
    if (!trimmed) {
      // Empty line -> Spacer
      elements.push(<div key={`spacer-${i}`} className="h-2" />);
      continue;
    }

    // Lists
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      elements.push(
        <div key={`list-${i}`} className="flex items-start gap-2 ml-2 mb-1">
          <span className="text-gray-400 mt-1">•</span>
          <span>{parseInlineStyles(trimmed.substring(2))}</span>
        </div>
      );
      continue;
    }
    
    // Numbered Lists (Simple support)
    if (/^\d+\.\s/.test(trimmed)) {
        const content = trimmed.replace(/^\d+\.\s/, '');
        const number = trimmed.match(/^\d+/)?.[0];
        elements.push(
            <div key={`num-list-${i}`} className="flex items-start gap-2 ml-2 mb-1">
              <span className="text-gray-400 font-mono text-[10px] mt-[3px]">{number}.</span>
              <span>{parseInlineStyles(content)}</span>
            </div>
        );
        continue;
    }

    // Headers (Simple support)
    if (trimmed.startsWith("# ")) {
        elements.push(<h1 key={`h1-${i}`} className="text-lg font-bold text-white mb-2 mt-4">{parseInlineStyles(trimmed.substring(2))}</h1>);
        continue;
    }
    if (trimmed.startsWith("## ")) {
        elements.push(<h2 key={`h2-${i}`} className="text-base font-bold text-white mb-2 mt-3">{parseInlineStyles(trimmed.substring(3))}</h2>);
        continue;
    }
     if (trimmed.startsWith("### ")) {
        elements.push(<h3 key={`h3-${i}`} className="text-sm font-bold text-gray-100 mb-1 mt-2">{parseInlineStyles(trimmed.substring(4))}</h3>);
        continue;
    }

    // Default Paragraph
    elements.push(
      <p key={`p-${i}`} className="mb-1 leading-relaxed">
        {parseInlineStyles(line)}
      </p>
    );
  }

  return elements;
};

const parseInlineStyles = (text: string): React.ReactNode[] => {
  // Tokenize string by special chars: **bold**, `code`
  // We use a regex causing split to capture delimiters
  // Regex: (`[^`]+`|\*\*[^*]+\*\*|\bhttps?:\/\/[^\s]+)
  
  // 1. Split by code blocks first to avoid processing stars inside code
  const parts = text.split(/(`[^`]+`)/g);
  
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
       return (
        <code
          key={`code-${i}`}
          className="bg-white/10 rounded px-1.5 py-0.5 font-mono text-[11px] text-yellow-100/80 tracking-wide mx-1"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    
    // Inside non-code parts, handle bold and links
    return <span key={`text-${i}`}>{parseBoldAndLinks(part)}</span>;
  });
};

const parseBoldAndLinks = (text: string): React.ReactNode[] => {
    // Split by bold
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.flatMap((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
            return [
                <strong key={`bold-${i}`} className="font-bold text-gray-100">
                    {part.slice(2, -2)}
                </strong>
            ];
        }
        
        // Links (basic url detection)
        // Detecting [text](url) is harder with split, let's just auto-link http/https
        // or simple [text](url) if possible. 
        // Let's stick to basic URL detection for now or simple text.
        // Actually, let's try to support [text](url) simply
        
         const linkParts = part.split(/(\[[^\]]+\]\([^)]+\))/g);
         return linkParts.map((subPart, j) => {
             const linkMatch = subPart.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
             if (linkMatch) {
                 return (
                     <a 
                        key={`link-${i}-${j}`}
                        href={linkMatch[2]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 underline"
                     >
                         {linkMatch[1]}
                     </a>
                 )
             }
             return subPart;
         });
    });
}
