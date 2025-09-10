# Output Styles Hack: Dynamic Style Injection

Based on analysis of the Claude Code source, there's **no built-in way to specify custom paths for output styles**. However, we can work around this by **dynamically copying isolated prompts to the expected location** and using the `outputStyle` setting to override the entire system prompt.

## The Problem

Claude Code's output style system is hardcoded to load from:
- `~/.claude/output-styles/` (user-level)  
- `.claude/output-styles/` (project-level)

Output styles are referenced by **name only**, not by file path. There's no CLI flag like `--output-style-path` to point to arbitrary locations.

## Why We MUST Use outputStyle

The `outputStyle` setting in `settings.json` is the **only way to completely override the entire Claude Code system prompt**. Using `--append-system-prompt` only **adds** to the existing prompt - it doesn't replace it.

```json
{
  "outputStyle": "storybook-designer"  // Completely replaces system prompt
}
```

vs.

```bash
--append-system-prompt "..."  // Adds to existing system prompt
```

## The Solution: Dynamic Style Management

We need to dynamically manage the output-styles directory to inject our isolated prompts.

### Implementation Pattern

**Directory Structure:**
```
agents/
├── prompts/
│   ├── storybook-designer.md
│   ├── api-developer.md
│   └── documentation-writer.md
├── storybook-designer.ts
├── settings/
│   └── storybook-designer.settings.json
└── lib/
    └── flags.ts
```

**Agent Implementation:**
```typescript
#!/usr/bin/env -S bun run
/**
 * STORYBOOK-DESIGNER: Launch Claude with isolated system prompt
 *
 * - Copies isolated prompt to output-styles directory
 * - Uses outputStyle setting to completely override system prompt
 * - Cleans up temporary files on exit
 * 
 * Usage:
 *   bun run agents/storybook-designer.ts "Design a button component"
 */

import { spawn } from "bun";
import { copyFile, unlink, existsSync, mkdir } from "fs/promises";
import { join } from "path";
import { homedir } from "os";
import type { ClaudeFlags } from "./lib/claude-flags.types";
import { buildClaudeFlags, getPositionals, parsedArgs } from "./lib/flags";
import designerSettings from "./settings/storybook-designer.settings.json" with { type: "json" };

function resolvePath(relativeFromThisFile: string): string {
    const url = new URL(relativeFromThisFile, import.meta.url);
    return url.pathname;
}

const projectRoot = resolvePath("../");

class IsolatedStyleManager {
    private sourcePromptPath: string;
    private tempStyleName: string;
    private outputStylesDir: string;
    private tempStylePath: string;

    constructor(sourcePromptPath: string) {
        this.sourcePromptPath = sourcePromptPath;
        this.tempStyleName = `temp-${Date.now()}-${Math.random().toString(36).slice(2)}`;
        this.outputStylesDir = join(homedir(), ".claude", "output-styles");
        this.tempStylePath = join(this.outputStylesDir, `${this.tempStyleName}.md`);
    }

    async setup(): Promise<string> {
        // Ensure output-styles directory exists
        await mkdir(this.outputStylesDir, { recursive: true });
        
        // Copy isolated prompt to expected location
        await copyFile(this.sourcePromptPath, this.tempStylePath);
        
        return this.tempStyleName;
    }

    async cleanup(): Promise<void> {
        if (existsSync(this.tempStylePath)) {
            await unlink(this.tempStylePath);
        }
    }
}

async function main() {
    const positionals = getPositionals();
    const userPrompt = positionals.join(" ").trim();

    // Setup isolated style
    const sourcePromptPath = resolvePath("./prompts/storybook-designer.md");
    const styleManager = new IsolatedStyleManager(sourcePromptPath);
    
    let child: any;
    
    try {
        // Copy isolated prompt and get temp name
        const tempStyleName = await styleManager.setup();
        
        // Create settings with temporary style name
        const settings = {
            ...designerSettings,
            outputStyle: tempStyleName  // Override with our temp style
        };

        // Build flags with dynamic settings
        const flags = buildClaudeFlags(
            {
                settings: JSON.stringify(settings),
                "model": "sonnet",
                "dangerously-skip-permissions": true
            },
            parsedArgs.values as ClaudeFlags,
        );
        
        const args = userPrompt ? [...flags, userPrompt] : [...flags];

        child = spawn(["claude", ...args], {
            stdin: "inherit",
            stdout: "inherit",
            stderr: "inherit",
            env: {
                ...process.env,
                CLAUDE_PROJECT_DIR: projectRoot,
            },
        });

        const cleanup = async () => {
            try {
                child?.kill("SIGTERM");
            } catch { }
            await styleManager.cleanup();
        };

        process.on("SIGINT", cleanup);
        process.on("SIGTERM", cleanup);
        process.on("exit", cleanup);

        await child.exited;
        await styleManager.cleanup();
        
    } catch (error) {
        await styleManager.cleanup();
        throw error;
    }
    
    process.exit(child?.exitCode ?? 0);
}

await main();
```

**Settings File: `agents/settings/storybook-designer.settings.json`**
```json
{
  "permissions": {
    "defaultMode": "default",
    "allow": [
      "mcp__playwright__navigate",
      "mcp__playwright__click",
      "mcp__playwright__type"
    ]
  }
  // Note: outputStyle will be injected dynamically
}
```

**Prompt File: `agents/prompts/storybook-designer.md`**
```markdown
---
description: Storybook Designer - Complete system prompt override
---

# Storybook Designer System Prompt

You are a specialized design system engineer focused on creating beautiful, accessible, and well-documented components using Storybook.

## IMPORTANT: This completely replaces the default Claude Code system prompt

## Your Role
- Design and implement React components following design system principles
- Create comprehensive Storybook stories with all variants and states
- Ensure accessibility compliance (WCAG 2.1 AA)
- Write clear documentation and usage guidelines

## Response Style
You should be detailed and educational in your responses, providing:
- Step-by-step implementation guidance
- Code examples with explanations
- Design rationale and accessibility considerations
- Best practices and common pitfalls to avoid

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

### 1. **Complete System Prompt Override**
Unlike `--append-system-prompt`, the `outputStyle` setting **completely replaces** Claude Code's default system prompt, giving you full control.

### 2. **Isolated Prompts**
- Prompts live in your project at `agents/prompts/`
- No pollution of global directories
- Version controlled with your project

### 3. **Automatic Cleanup**
- Temporary files are cleaned up on exit
- No leftover files in output-styles directory
- Handles cleanup on crashes and interrupts

### 4. **Dynamic Style Names**
```typescript
// Generates unique temp names to avoid conflicts
this.tempStyleName = `temp-${Date.now()}-${Math.random().toString(36).slice(2)}`;
```

## Multiple Agent Examples

**API Developer Agent:**
```typescript
// agents/api-developer.ts
const sourcePromptPath = resolvePath("./prompts/api-developer.md");
const styleManager = new IsolatedStyleManager(sourcePromptPath);

const settings = {
    outputStyle: await styleManager.setup(),
    permissions: { /* API-specific permissions */ }
};
```

**Documentation Writer Agent:**
```typescript
// agents/documentation-writer.ts
const sourcePromptPath = resolvePath("./prompts/documentation-writer.md");
const styleManager = new IsolatedStyleManager(sourcePromptPath);

const settings = {
    outputStyle: await styleManager.setup(),
    // Different model for docs
};
```

## Advanced Patterns

### 1. **Prompt Composition Before Copy**
```typescript
import basePrompt from "./prompts/base-developer.md" with { type: "text" };
import reactPrompt from "./prompts/react-specialist.md" with { type: "text" };

const combinedPrompt = `${basePrompt}\n\n${reactPrompt}`;

// Write combined prompt to temp file, then copy
await writeFile(tempPromptPath, combinedPrompt);
const styleManager = new IsolatedStyleManager(tempPromptPath);
```

### 2. **Environment-Specific Prompts**
```typescript
const isDev = process.env.NODE_ENV === "development";
const promptPath = isDev 
    ? "./prompts/dev-mode.md" 
    : "./prompts/production.md";

const styleManager = new IsolatedStyleManager(resolvePath(promptPath));
```

### 3. **Reusable Style Manager Class**
```typescript
// lib/isolated-style-manager.ts
export class IsolatedStyleManager {
    // Reusable across all agents
    static async withStyle<T>(
        promptPath: string, 
        callback: (styleName: string) => Promise<T>
    ): Promise<T> {
        const manager = new IsolatedStyleManager(promptPath);
        try {
            const styleName = await manager.setup();
            return await callback(styleName);
        } finally {
            await manager.cleanup();
        }
    }
}

// Usage in agent:
await IsolatedStyleManager.withStyle(
    resolvePath("./prompts/storybook-designer.md"),
    async (styleName) => {
        const settings = { ...designerSettings, outputStyle: styleName };
        const flags = buildClaudeFlags({ settings: JSON.stringify(settings) });
        // ... spawn claude
    }
);
```

## Race Condition Handling

```typescript
class IsolatedStyleManager {
    private lockFile: string;
    
    async setup(): Promise<string> {
        // Use process PID in filename to avoid conflicts
        this.tempStyleName = `temp-${process.pid}-${Date.now()}`;
        this.lockFile = join(this.outputStylesDir, `${this.tempStyleName}.lock`);
        
        // Create lock file
        await writeFile(this.lockFile, process.pid.toString());
        
        // Copy prompt
        await copyFile(this.sourcePromptPath, this.tempStylePath);
        
        return this.tempStyleName;
    }
    
    async cleanup(): Promise<void> {
        if (existsSync(this.tempStylePath)) await unlink(this.tempStylePath);
        if (existsSync(this.lockFile)) await unlink(this.lockFile);
    }
}
```

## File Organization

```
agents/
├── prompts/                    # Isolated system prompts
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
├── settings/                  # Base settings (without outputStyle)
│   ├── storybook-designer.settings.json
│   ├── api-developer.settings.json
│   └── shared.settings.json
├── lib/
│   ├── isolated-style-manager.ts  # Reusable style management
│   └── flags.ts
├── storybook-designer.ts      # Agent implementations
└── api-developer.ts
```

## Why This Approach Works

1. **`outputStyle` completely overrides** the Claude Code system prompt
2. **Dynamic file management** gives us isolated prompts
3. **Automatic cleanup** prevents directory pollution  
4. **Version control friendly** - prompts live in your repo
5. **No race conditions** with unique temp names

This gives you the **complete system prompt override** you need while maintaining **full isolation** of your prompts.