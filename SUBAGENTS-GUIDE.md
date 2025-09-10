# Claude Code Subagents Guide

Based on analysis of the Claude Code CLI source code, here's how subagents work internally:

## How Subagents Work

**Subagents load their own defined prompts, not a shared "default" prompt.**

### 1. Agent Definition Structure

Each subagent is defined with its own `systemPrompt` field. For example, the built-in `general-purpose` agent has:

```javascript
var Eh1 = {
  agentType: "general-purpose",
  whenToUse: "General-purpose agent for researching complex questions...",
  tools: ["*"],
  systemPrompt: `You are an agent for Claude Code, Anthropic's official CLI for Claude. 
  Given the user's message, you should use the tools available to complete the task...`,
  source: "built-in",
  baseDir: "built-in", 
  model: "sonnet"
};
```

### 2. Agent Loading Process

When a subagent is invoked through the Task tool:

1. **Find agent definition**: `M = R.find((Q0)=>Q0.agentType===B)`
2. **Extract system prompt**: `b = [M.systemPrompt]`
3. **Process prompt**: `Y1 = b ? await Tj0(Array.isArray(b)?b:[b], k, J1) : await nP0(k, J1)`

### 3. The GnB Function Role

The `GnB` function found in the source is **NOT** the system prompt for subagents. Instead, it's the **description prompt** for the Task tool itself - it explains to the main Claude instance when and how to use the Task tool to launch subagents.

```javascript
async function GnB(A){
  return `Launch a new agent to handle complex, multi-step tasks autonomously...`
}
```

This function generates the prompt that appears in the Task tool's description, helping the main Claude instance understand how to use agents.

### 4. Agent Types

#### Built-in Agents
- Hardcoded `systemPrompt` strings in the Claude Code source
- Examples: `general-purpose`, `output-style-setup`
- Source: `"built-in"`

#### User-Defined Agents  
- Loaded from markdown files in directories like `~/.claude/agents/` or `.claude/agents/`
- The markdown file content becomes the `systemPrompt`
- Source: `"userSettings"`, `"projectSettings"`, etc.

#### Plugin Agents
- Loaded from plugin directories 
- Similar markdown-based definitions
- Source: `"plugin"`

### 5. Key Evidence

The critical line in the source shows that each agent uses its own system prompt:

```javascript
b = [M.systemPrompt], // This gets the specific agent's system prompt
// NOT the GnB function output
```

### 6. Agent Creation Process

When creating custom agents, the system:

1. Defines the agent structure with `agentType`, `whenToUse`, `tools`, and `systemPrompt`
2. Saves this to a markdown file with frontmatter
3. Loads the agent definition when Claude Code starts
4. Makes it available for the Task tool to invoke

## Conclusion

**Each subagent loads its own unique, specialized system prompt** - not a shared default prompt. The `GnB` function is metadata about the Task tool itself, explaining to the parent Claude instance how to use the agent system.

This architecture allows for:
- Specialized agents with domain-specific instructions
- Custom user-defined agents
- Plugin-based agent extensions
- Consistent tool access patterns across agent types