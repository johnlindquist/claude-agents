# Output Styles Hack: Hardcoded Prompts

Based on analysis of the Claude Code source, there's **no built-in way to specify custom paths for output styles**. However, we can work around this by **hardcoding prompts directly into agents** and using `--append-system-prompt`.

## The Problem

Claude Code's output style system is hardcoded to load from:
- `~/.claude/output-styles/` (user-level)  
- `.claude/output-styles/` (project-level)

Output styles are referenced by **name only**, not by file path. There's no CLI flag like `--output-style-path` to point to arbitrary locations.

## The Solution: Hardcoded Prompt Injection

Instead of fighting the output style system, we can bypass it entirely by bundling prompts at compile time and injecting them via `--append-system-prompt`.

### Implementation Pattern

**Directory Structure:**
```
agents/
├── prompts/
│   ├── storybook-designer.md
│   ├── api-developer.md
│   └── documentation-writer.md
├── storybook-designer.ts
└── lib/
    └── flags.ts
```

**Agent Implementation:**
```typescript
#!/usr/bin/env -S bun run
/**
 * STORYBOOK-DESIGNER: Launch Claude with hardcoded design system prompt
 *
 * - Imports the markdown prompt at compile time
 * - Passes it via --append-system-prompt
 * - No dependency on output-styles directory
 * 
 * Usage:
 *   bun run agents/storybook-designer.ts "Design a button component"
 */

import { spawn } from "bun";
import type { ClaudeFlags } from "./lib/claude-flags.types";
import { buildClaudeFlags, getPositionals, parsedArgs } from "./lib/flags";

// Import prompt at compile time - gets bundled into the executable
import storybookPrompt from "./prompts/storybook-designer.md" with { type: "text" };

function resolvePath(relativeFromThisFile: string): string {
    const url = new URL(relativeFromThisFile, import.meta.url);
    return url.pathname;
}

const projectRoot = resolvePath("../");

async function main() {
    const positionals = getPositionals();
    const userPrompt = positionals.join(" ").trim();

    // Build flags with hardcoded system prompt
    const flags = buildClaudeFlags(
        {
            "append-system-prompt": storybookPrompt,
            "model": "sonnet",
            "dangerously-skip-permissions": true
        },
        parsedArgs.values as ClaudeFlags,
    );
    
    const args = userPrompt ? [...flags, userPrompt] : [...flags];

    const child = spawn(["claude", ...args], {
        stdin: "inherit",
        stdout: "inherit",
        stderr: "inherit",
        env: {
            ...process.env,
            CLAUDE_PROJECT_DIR: projectRoot,
        },
    });

    const onExit = () => {
        try {
            child.kill("SIGTERM");
        } catch { }
    };
    process.on("SIGINT", onExit);
    process.on("SIGTERM", onExit);

    await child.exited;
    process.exit(child.exitCode ?? 0);
}

await main();
```

**Example Prompt File: `agents/prompts/storybook-designer.md`**
```markdown
# Storybook Designer System Prompt

You are a specialized design system engineer focused on creating beautiful, accessible, and well-documented components using Storybook.

## Your Role
- Design and implement React components following design system principles
- Create comprehensive Storybook stories with all variants and states
- Ensure accessibility compliance (WCAG 2.1 AA)
- Write clear documentation and usage guidelines

## Component Design Philosophy
- Start with the user's needs and use cases
- Design for consistency across the system
- Prioritize accessibility from the start
- Create flexible APIs that scale

## Output Format
When creating components, always provide:
1. The React component with TypeScript
2. Complete Storybook stories
3. Accessibility considerations
4. Usage documentation
5. Design tokens/CSS variables used

## Best Practices
- Use semantic HTML elements
- Implement proper ARIA attributes
- Support keyboard navigation
- Test with screen readers
- Follow the principle of progressive enhancement
```

## Key Benefits

### 1. **Zero Dependencies on Output Styles**
- No need to manage files in `.claude/output-styles/`
- No symlinks or temporary files
- No cleanup required

### 2. **Compile-Time Bundling**
```typescript
// Prompt gets embedded in the compiled agent
import storybookPrompt from "./prompts/storybook-designer.md" with { type: "text" };
```

### 3. **Version Control Friendly**
- Prompts live in your project repository
- Easy to track changes and collaborate
- No hidden files in home directories

### 4. **Complete Isolation**
- Each agent has its own dedicated prompt
- No conflicts with global Claude Code settings
- Reproducible across different environments

## Multiple Agent Examples

**API Developer Agent:**
```typescript
import apiDeveloperPrompt from "./prompts/api-developer.md" with { type: "text" };

const flags = buildClaudeFlags({
    "append-system-prompt": apiDeveloperPrompt,
    "model": "sonnet",
});
```

**Documentation Writer Agent:**
```typescript
import docsPrompt from "./prompts/documentation-writer.md" with { type: "text" };

const flags = buildClaudeFlags({
    "append-system-prompt": docsPrompt,
    "model": "claude-3-haiku-20240307", // Cheaper for docs
});
```

## Advanced Patterns

### 1. **Prompt Composition**
```typescript
import basePrompt from "./prompts/base-developer.md" with { type: "text" };
import reactPrompt from "./prompts/react-specialist.md" with { type: "text" };

const combinedPrompt = `${basePrompt}\n\n${reactPrompt}`;

const flags = buildClaudeFlags({
    "append-system-prompt": combinedPrompt,
});
```

### 2. **Dynamic Prompt Generation**
```typescript
import templatePrompt from "./prompts/template.md" with { type: "text" };

function generatePrompt(framework: string, style: string) {
    return templatePrompt
        .replace("{{FRAMEWORK}}", framework)
        .replace("{{STYLE}}", style);
}

const prompt = generatePrompt("React", "Tailwind CSS");
```

### 3. **Environment-Specific Prompts**
```typescript
const isDev = process.env.NODE_ENV === "development";
const promptFile = isDev ? "./prompts/dev-mode.md" : "./prompts/production.md";

const prompt = await import(promptFile, { with: { type: "text" } });
```

## Comparison to Original Approach

### Before (Settings-Based)
```typescript
// Relies on external output-styles directory
const flags = buildClaudeFlags({
    settings: JSON.stringify({
        outputStyle: "storybook-designer" // Must exist in ~/.claude/output-styles/
    }),
});
```

### After (Hardcoded)
```typescript
// Self-contained, no external dependencies
import prompt from "./prompts/storybook-designer.md" with { type: "text" };

const flags = buildClaudeFlags({
    "append-system-prompt": prompt,
});
```

## Implementation Checklist

- [ ] Create `agents/prompts/` directory
- [ ] Move existing output styles to prompt files
- [ ] Update agents to import prompts at compile time
- [ ] Remove dependencies on output-styles directories
- [ ] Add TypeScript types for text imports
- [ ] Create prompt templates for common patterns
- [ ] Add validation for prompt content

## File Organization

```
agents/
├── prompts/                    # All system prompts
│   ├── base/                  # Shared/base prompts
│   │   ├── developer.md
│   │   └── assistant.md
│   ├── specialists/           # Role-specific prompts
│   │   ├── storybook-designer.md
│   │   ├── api-developer.md
│   │   ├── documentation-writer.md
│   │   └── test-engineer.md
│   └── experimental/          # Work-in-progress prompts
│       └── ai-tutor.md
├── storybook-designer.ts      # Agent implementations
├── api-developer.ts
└── lib/
    └── flags.ts
```

This approach gives you **complete control** over your system prompts while working entirely within Claude Code's existing architecture.