import React, { useRef, useState } from 'react';
import { Bold, Italic, Underline, List, ListOrdered, Link, Quote, Code, Type, Eye } from 'lucide-react';

const RichTextEditor = ({ value, onChange, placeholder = "Enter your message..." }) => {
  const textareaRef = useRef(null);
  const [isPreview, setIsPreview] = useState(false);
  const [activeFormats, setActiveFormats] = useState(new Set());

  const insertText = (before, after = '') => {
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    
    const newText = value.substring(0, start) + before + selectedText + after + value.substring(end);
    onChange(newText);
    
    // Set cursor position after insertion
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + before.length + selectedText.length + after.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const formatText = (format) => {
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    
    let before, after;
    
    switch (format) {
      case 'bold':
        before = '**';
        after = '**';
        break;
      case 'italic':
        before = '*';
        after = '*';
        break;
      case 'underline':
        before = '<u>';
        after = '</u>';
        break;
      case 'code':
        before = '`';
        after = '`';
        break;
      case 'strikethrough':
        before = '~~';
        after = '~~';
        break;
      case 'codeblock':
        before = '```\n';
        after = '\n```';
        break;
      case 'quote':
        before = '> ';
        after = '';
        break;
      case 'link':
        const url = prompt('Enter URL:');
        if (url) {
          before = '[';
          after = `](${url})`;
        } else {
          return;
        }
        break;
      case 'ul':
        before = '- ';
        after = '';
        break;
      case 'ol':
        before = '1. ';
        after = '';
        break;
      case 'h1':
        before = '# ';
        after = '';
        break;
      case 'h2':
        before = '## ';
        after = '';
        break;
      case 'h3':
        before = '### ';
        after = '';
        break;
      default:
        return;
    }
    
    insertText(before, after);
  };

  const convertToHtml = (text) => {
    if (!text) return '';
    
    let html = text
      // Escape HTML first
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      // Code blocks with syntax highlighting
      .replace(/```([a-zA-Z]*)?\n?([\s\S]*?)```/g, (match, lang, code) => {
        const language = lang ? ` data-lang="${lang}"` : '';
        return `<div class="relative"><pre class="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto my-4 font-mono text-sm border border-gray-700"${language}><code class="block">${code.trim()}</code></pre>${lang ? `<span class="absolute top-2 right-2 text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded">${lang}</span>` : ''}</div>`;
      })
      // Inline code
      .replace(/`([^`]+)`/g, '<code class="bg-red-50 text-red-700 px-2 py-1 rounded font-mono text-sm border border-red-200">$1</code>')
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-900">$1</strong>')
      // Italic
      .replace(/\*(.*?)\*/g, '<em class="italic text-gray-700">$1</em>')
      // Underline
      .replace(/&lt;u&gt;(.*?)&lt;\/u&gt;/g, '<u class="underline decoration-2 underline-offset-2">$1</u>')
      // Strikethrough
      .replace(/~~(.*?)~~/g, '<del class="line-through text-gray-500 opacity-75">$1</del>')
      // Headers with better styling
      .replace(/^### (.*$)/gm, '<h3 class="text-lg font-bold text-gray-900 mt-8 mb-4 pb-2 border-b border-gray-200 flex items-center"><span class="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm mr-3">H3</span>$1</h3>')
      .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold text-gray-900 mt-8 mb-4 pb-3 border-b-2 border-gray-300 flex items-center"><span class="bg-green-100 text-green-800 px-2 py-1 rounded text-sm mr-3">H2</span>$1</h2>')
      .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold text-gray-900 mt-8 mb-6 pb-4 border-b-4 border-blue-500 flex items-center"><span class="bg-purple-100 text-purple-800 px-3 py-1 rounded text-sm mr-3">H1</span>$1</h1>')
      // Enhanced blockquotes
      .replace(/^&gt; (.*$)/gm, '<blockquote class="border-l-4 border-blue-500 bg-gradient-to-r from-blue-50 to-transparent pl-6 py-3 my-4 italic text-gray-700 rounded-r-lg shadow-sm relative"><div class="absolute left-2 top-2 text-blue-400 text-2xl font-bold">&ldquo;</div>$1</blockquote>')
      // Enhanced links
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium border-b border-blue-300 hover:border-blue-500 transition-all duration-200" target="_blank" rel="noopener noreferrer">$1<svg class="w-3 h-3 ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z"></path><path d="M5 5a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2v-1a1 1 0 10-2 0v1H5V7h1a1 1 0 000-2H5z"></path></svg></a>')
      // Enhanced lists
      .replace(/^- (.*$)/gm, '<li class="flex items-start mb-2 pl-2"><span class="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span><span class="text-gray-700">$1</span></li>')
      .replace(/^\d+\. (.*$)/gm, '<li class="flex items-start mb-2 pl-2"><span class="flex-shrink-0 bg-gray-200 text-gray-700 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">•</span><span class="text-gray-700">$1</span></li>')
      // Horizontal rule
      .replace(/^---$/gm, '<hr class="border-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-8">')
      // Tables (basic)
      .replace(/\|(.+)\|/g, (match, content) => {
        const cells = content.split('|').map(cell => `<td class="px-4 py-2 border border-gray-200">${cell.trim()}</td>`).join('');
        return `<tr>${cells}</tr>`;
      })
      // Paragraphs and line breaks
      .replace(/\n\n/g, '</p><p class="mb-4 text-gray-700 leading-relaxed">')
      .replace(/\n/g, '<br>');
    
    // Wrap lists
    html = html.replace(/(<li class="flex[^>]*>.*?<\/li>\s*)+/gs, '<ul class="space-y-1 my-4">$&</ul>');
    
    // Wrap tables
    html = html.replace(/(<tr>.*?<\/tr>\s*)+/gs, '<table class="w-full border-collapse border border-gray-300 my-4 rounded-lg overflow-hidden">$&</table>');
    
    // Wrap in paragraph if not already wrapped
    if (!html.startsWith('<')) {
      html = '<div class="prose prose-sm max-w-none"><p class="mb-4 text-gray-700 leading-relaxed">' + html + '</p></div>';
    } else {
      html = '<div class="prose prose-sm max-w-none">' + html + '</div>';
    }
    
    return html;
  };

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
      {/* Toolbar */}
      <div className="flex items-center gap-1 p-3 border-b border-gray-200 bg-gray-50 flex-wrap">
        <button
          type="button"
          onClick={() => formatText('bold')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          title="Bold (**text**)"
        >
          <Bold className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => formatText('italic')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          title="Italic (*text*)"
        >
          <Italic className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => formatText('underline')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          title="Underline (<u>text</u>)"
        >
          <Underline className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => formatText('code')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          title="Code (`text`)"
        >
          <Code className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => formatText('strikethrough')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          title="Strikethrough (~~text~~)"
        >
          <span className="text-sm font-bold line-through">S</span>
        </button>
        <button
          type="button"
          onClick={() => formatText('codeblock')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-xs font-bold"
          title="Code Block (```)"
        >
          {'{}'}
        </button>
        
        <div className="w-px h-6 bg-gray-300 mx-2" />
        
        <button
          type="button"
          onClick={() => formatText('h1')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-xs font-bold"
          title="Heading 1 (# text)"
        >
          H1
        </button>
        <button
          type="button"
          onClick={() => formatText('h2')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-xs font-bold"
          title="Heading 2 (## text)"
        >
          H2
        </button>
        <button
          type="button"
          onClick={() => formatText('h3')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-xs font-bold"
          title="Heading 3 (### text)"
        >
          H3
        </button>
        
        <div className="w-px h-6 bg-gray-300 mx-2" />
        
        <button
          type="button"
          onClick={() => formatText('ul')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          title="Bullet List (- text)"
        >
          <List className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => formatText('ol')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          title="Numbered List (1. text)"
        >
          <ListOrdered className="h-4 w-4" />
        </button>
        
        <div className="w-px h-6 bg-gray-300 mx-2" />
        
        <button
          type="button"
          onClick={() => formatText('link')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          title="Link ([text](url))"
        >
          <Link className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => formatText('quote')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          title="Quote (> text)"
        >
          <Quote className="h-4 w-4" />
        </button>
        
        <div className="w-px h-6 bg-gray-300 mx-2" />
        
        <button
          type="button"
          onClick={() => setIsPreview(!isPreview)}
          className={`p-2 rounded-lg transition-colors ${
            isPreview ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-200'
          }`}
          title="Toggle Preview"
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>

      {/* Editor/Preview */}
      {isPreview ? (
        <div className="p-6 min-h-[200px] bg-white max-w-none overflow-hidden">
          <div dangerouslySetInnerHTML={{ __html: convertToHtml(value || '') }} />
        </div>
      ) : (
        <textarea
          ref={textareaRef}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full p-4 min-h-[200px] resize-none focus:outline-none font-mono text-sm leading-relaxed"
          style={{ minHeight: '200px' }}
        />
      )}
      
      {/* Format Guide */}
      <div className="px-4 py-2 bg-gray-50 border-t border-gray-200 text-xs text-gray-500">
        <span className="font-medium">Quick Guide:</span>
        <span className="ml-2">**bold** *italic* `code` ``` codeblock ``` # heading quote - list ~~strike~~</span>
      </div>
    </div>
  );
};

export default RichTextEditor;