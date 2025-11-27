# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2025-11-27

### Added
- Five new gradient themes: `noir`, `graphite`, `midnight`, `warm`, and `bumblebee`.
- Categorized themes into **Vibrant Themes** (neon, sunset, ocean, forest, bumblebee) and **Dark Themes** (graphite, noir, midnight, warm).

### Changed
- Default theme changed from `neon` to `graphite` for a more professional default appearance.
- Updated README with comprehensive theme documentation including descriptions for all 9 themes.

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
