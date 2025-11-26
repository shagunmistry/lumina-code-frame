# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.3] - 2025-11-26

### Added
- New `MarkdownRenderer` component to support rich text formatting for AI-generated messages.
- Support for syntax highlighting within AI responses.
- Added support for markdown elements: headers, lists (bullet & numbered), bold text, and hyperlinks.

### Changed
- Migrated Google Gemini integration from `@google/generative-ai` to the newer `@google/genai` SDK.
- Updated AI model to `gemini-2.5-pro` for improved responses.
- Enhanced error handling in `GeminiService`.
- Updated `CodeFrame` to render AI messages using the new markdown renderer.

### Removed
- Removed "Share as Image" functionality and related UI controls from the CodeFrame toolbar.
