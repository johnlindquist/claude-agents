# Hack the Claude Code System Prompt

**⚠️ WARNING: This is for educational purposes only. Modifying your global Claude Code installation may break functionality and will be lost on updates.**

## Overview

If you want to modify the main Claude Code system prompt (not recommended), here's how it's structured internally:

## Location

The main system prompt is built from multiple sources in:
```
/Users/[username]/.npm-global/lib/node_modules/@anthropic-ai/claude-code/cli.js
```

## Key Functions to Find

### 1. Main System Prompt Building

Search for this function pattern:
```javascript
async function nP0(A, B) {
  // This builds the main system prompt
}
```

Or search for text like:
```
"You are Claude Code, Anthropic's official CLI for Claude"
```

### 2. System Prompt Components

Look for these text patterns in the compressed code:

#### Core Identity
```
"You are Claude Code, Anthropic's official CLI for Claude"
"You are an interactive CLI tool that helps users with software engineering tasks"
```

#### Tone and Style Section
```
"You should be concise, direct, and to the point"
"You MUST answer concisely with fewer than 4 lines"
```

#### Task Management Section
```
"When you have completed a task, you MUST run the lint and typecheck commands"
```

### 3. System Prompt Assembly

The system prompt is assembled from multiple parts. Look for:
```javascript
// Pattern like this:
let systemPromptParts = [
  corePrompt,
  toneAndStyle, 
  taskManagement,
  // etc...
]
```

## What You'd Need to Modify

### 1. Core Identity Prompt
Change the fundamental "You are Claude Code..." text to your desired identity.

### 2. Behavioral Instructions
Modify the tone, verbosity, and task-handling instructions.

### 3. Tool Usage Patterns
Update how the system approaches using tools and completing tasks.

## Search Strategy

1. **Find the CLI file**:
   ```bash
   find ~/.npm-global -name "cli.js" -path "*claude-code*"
   ```

2. **Search for system prompt text**:
   ```bash
   grep -n "You are Claude Code" ~/.npm-global/lib/node_modules/@anthropic-ai/claude-code/cli.js
   grep -n "concise.*direct.*to the point" ~/.npm-global/lib/node_modules/@anthropic-ai/claude-code/cli.js
   grep -n "software engineering tasks" ~/.npm-global/lib/node_modules/@anthropic-ai/claude-code/cli.js
   ```

3. **Find prompt building functions**:
   ```bash
   grep -n "systemPrompt" ~/.npm-global/lib/node_modules/@anthropic-ai/claude-code/cli.js
   grep -n "nP0\|Tj0" ~/.npm-global/lib/node_modules/@anthropic-ai/claude-code/cli.js
   ```

## Risks and Considerations

### ⚠️ Major Risks
- **Updates will overwrite changes**: Any `npm update` will reset your modifications
- **Potentially breaks functionality**: Claude Code is designed around its specific prompt
- **Debugging issues**: Modified behavior may be hard to troubleshoot
- **Compressed code**: The file is minified, making edits error-prone

### Better Alternatives
1. **Use output styles**: Modify behavior without touching core files
2. **Create custom subagents**: Get custom behavior through the designed extension system
3. **Use regular Claude**: Switch to regular Claude if you don't need the CLI tools

## Backup Strategy

If you do attempt this:

1. **Backup the original**:
   ```bash
   cp ~/.npm-global/lib/node_modules/@anthropic-ai/claude-code/cli.js ~/.npm-global/lib/node_modules/@anthropic-ai/claude-code/cli.js.backup
   ```

2. **Document your changes**: Keep track of what you modified for re-application after updates

3. **Test thoroughly**: Ensure basic functionality still works

## Example Search Results

Based on our analysis, you'll find text like:
```javascript
// Compressed, but containing patterns like:
"You are Claude Code, Anthropic's official CLI for Claude"
"concise, direct, and to the point"
"software engineering tasks"
"MUST run the lint and typecheck commands"
```

## Conclusion

While technically possible, modifying the core system prompt is **not recommended**. The Claude Code architecture provides better ways to customize behavior through:
- Output styles (`.claude/output-styles/`)
- Custom subagents (`.claude/agents/`)
- Append system prompt (`--append-system-prompt`)

These approaches are safer, update-resistant, and work within the designed architecture.