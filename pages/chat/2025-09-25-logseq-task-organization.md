# Chat: Logseq Task Organisation & Properties Q&A

date:: [[2025-09-25]]
participants:: [[User]], [[Google AI]]
tags:: #chat #transcript #logseq #task-management #properties #priorities #eisenhower-matrix
type:: conversation

## Summary
- Comprehensive Q&A session exploring Logseq's task prioritisation system, custom commands vs templates, properties vs tags, and organisational strategies for managing information and tasks effectively

## Key Points
- **Priority Systems**:: Built-in [#A/B/C] tags vs custom tags - native support vs flexibility trade-offs
- **Custom Commands**:: config.edn commands are static text snippets; templates needed for dynamic input
- **Properties vs Tags**:: Tags for quick visual labelling, properties for structured metadata and queries
- **Task States**:: TODO/DOING vs LATER/NOW workflows can be combined with priorities
- **Nested Tags**:: Best for true hierarchical relationships; properties better for key-value pairs

## Transcript

[IMPORTANT: Complete conversation with 19+ turns maintained below]

### 1. [[User]]
- How do people annotate tasks with priority level in logseq?

### 2. [[Google AI]]
- Use built-in tag system with [#A], [#B], and [#C]
- Add via command menu: /A, /B, /C or manually type [#A]
- Example: `TODO [#A] Finalise the Logseq report`
- Real power comes from queries to organise by priority
- Can create custom tags like #P1-P4 for frameworks like Eisenhower Matrix
- Provided example query for grouping tasks by priority
- Best practices: use queries, add context, balance systems

### 3. [[User]]
- Yeah ok so I guess what I am looking for is typed children? Can this be done?

### 4. [[Google AI]]
- [Continued with explanation about using custom priority tags and queries]

### 5. [[User]]
- Any disadvantage to using custom priority tags over the default ones?

### 6. [[Google AI]]
- **Loss of built-in functionality**:
  - No native sort order
  - No automatic query integration
  - No quick command (/A, /B, /C)
  - No visual distinction by default
- **Increased setup overhead**:
  - Requires custom queries
  - Potential for inconsistencies (#P-1 vs #P1)
  - Dependency on properties
- **When to use custom tags**: For systems like Eisenhower Matrix, greater specificity, future-proofing

### 7. [[User]]
- Hmm.. I do like the eisenhower matrix. Does adding D help for non-urgent non-important? Or does D not really exist?

### 8. [[Google AI]]
- [#D] provides no special treatment in Logseq
- Functionally same as any other custom tag
- Manual entry required (no /D command)
- Requires custom queries to recognise
- Standard tag behaviour - creates linked page
- For "Eliminate" quadrant, consider not displaying in main queries or using #eliminate

### 9. [[User]]
- All I'd have to type is #d right? That's two keystrokes. Is that actually better then /d enter?

### 10. [[Google AI]]
- Keystroke count is misleading - it's about features not speed
- **/A command offers**:
  - Immediate command palette
  - Built-in sorting and queries
  - Future-proofing with block properties
  - No-friction flow
- **#d approach lacks**:
  - No special styling
  - Pollutes tag space
  - Inconsistent data structure
- Conclusion: #d technically fast but fewer features

### 11. [[User]]
- I mean, #D

### 12. [[Google AI]]
- Core distinction is functionality, not keystrokes
- **#D (Custom Tag)**:
  - Creates standard page reference
  - Keystrokes: # followed by d
  - No priority:: D property
  - Manual sorting required
- **/A (Built-in Priority)**:
  - Creates priority:: A block property
  - Native sorting support
  - Part of wider command system
- Better to use descriptive tags like #eliminate or #not-important

### 13. [[User]]
- What does #D produce vs /D enter? As in the actual data

### 14. [[Google AI]]
- **Custom #D tag produces**: `- TODO Task to delete [[D]]` or `#D`
- **Built-in /A command produces**:
  ```
  - TODO Task with high priority
    priority:: A
  ```
- Difference: tag vs dedicated block property
- Properties enable native sorting and ecosystem integration

### 15. [[User]]
- Is it possible to create custom commands for example /D enter > priority:: D

### 16. [[Google AI]]
- Yes! Edit config.edn file:
  ```clojure
  :commands [
    ["D", "priority:: D"]
  ]
  ```
- Navigate to ... menu > Settings > General > Edit config.edn
- Save and reload Logseq
- Type /D to insert priority:: D
- Alternative: Use Power Tags plugin for visual approach

### 17. [[User]]
- Why does the example command for Review have no slash prefix but /D does?

### 18. [[Google AI]]
- Command name doesn't require / prefix in definition
- First string is trigger, second is output
- / is just convention for accessing command menu
- Both `["Review", "TODO: [[Code Review]]"]` and `["D", "priority:: D"]` work
- Type /review or /d to trigger either

### 19. [[User]]
- This is real confusing. So it doesn't really matter if you put / in the command or not?

### 20. [[Google AI]]
- Correct - / prefix in config.edn doesn't matter
- / key opens command menu in Logseq
- Command name is what appears in menu
- Examples:
  - `["D", "priority:: D"]` → type /d to trigger
  - `["/D", "priority:: D"]` → also type /d to trigger
- Better to define without slash for clarity

### 21. [[User]]
- Can commands have args? Like I might want to have a "type" property on a block. I would type /type {painpoint}

### 22. [[Google AI]]
- config.edn commands don't support arguments - static text only
- Solution: Use templates for dynamic input
- Create template with `<% %>` for cursor placement:
  ```markdown
  - template:: type-template
    - type:: <% %>
  ```
- Command can trigger template: `["type", "{{template type-template}}"]`
- Templates allow dynamic insertion, commands just trigger

### 23. [[User]]
- Where does the LATER/NOW etc fit with tasks TODO/DOING

### 24. [[Google AI]]
- **Standard workflow**: TODO → DOING → DONE
- **Alternative workflow**: LATER → NOW → DONE
  - LATER: Future unspecified time (like TODO but more passive)
  - NOW: Immediate attention (like DOING but more urgent)
- Can combine both workflows project by project
- Use TODO for general inbox, LATER for future horizon, NOW for current focus
- Logseq cycles NOW → LATER → DONE by default
- Choose based on work style preference

### 25. [[User]]
- Can all 3 of TODO LATER A,B,C be combined

### 26. [[Google AI]]
- Yes! Task status and priority are separate:
  - Task status = block marker (TODO, LATER, etc.)
  - Priority = block property ([#A], [#B], [#C])
- Examples:
  - `TODO [#A] Finalise quarterly report`
  - `LATER [#B] Brainstorm new project`
  - `DOING [#A] Write introduction`
- Powerful for queries filtering by both status and priority
- Provided Eisenhower Matrix query example

### 27. [[User]]
- When I type /D, it adds the priority:: D inline, rather than where it should be (underneath / inside)

### 28. [[Google AI]]
- config.edn commands insert plain text inline - can't control formatting
- Solution: Use template for proper formatting
  ```markdown
  - template:: priority-D
    priority:: D
  ```
- Command triggers template: `["D", "{{template priority-D}}"]`
- Template ensures property on new line beneath task

### 29. [[User]]
- So there's quite a few different ways to organise information in logseq. Currently I'm in my daily note recording learning and pain points. How to catalog?

### 30. [[Google AI]]
- **Tags with hierarchy**: Simple, visual
  - #painpoint/logseq, #learning/logseq
  - Creates automatic pages and hierarchy
- **Properties**: Structured, powerful queries
  - type:: painpoint, topic:: logseq
  - Better for sophisticated filtering
- **Power Tags plugin**: Automates property creation
- **Recommendation**:
  - Use templates with custom commands for consistency
  - Example config: `["painpoint", "type:: painpoint topic:: logseq"]`

### 31. [[User]]
- What are good general rules of thumb for when tags should be used over properties?

### 32. [[Google AI]]
- **Use tags when**:
  - Quick visual labelling needed
  - General broad concepts
  - Informal status flags
  - Visual hierarchy desired (#category/topic)
- **Use properties when**:
  - Tag is key-value pair
  - Structured metadata needed
  - Powerful queries required
  - Consistency is important
- Properties = robust structure, tags = quick capture

### 33. [[User]]
- When to use nested tags

### 34. [[Google AI]]
- **Use nested tags for**:
  - Hierarchical structures (#project/alpha/planning)
  - Preventing ambiguity (#fruit/apple vs #company/apple)
  - Visual overview in page hierarchy
  - Filtering in queries
- **Use properties instead for**:
  - Key-value relationships
  - Many-to-many relationships
  - More flexible querying
- Rule of thumb: true parent-child = nested tags, attributes = properties

### 35. [[User]]
- Can you please summarise our conversation, with all the questions and proposed solutions

### 36. [[Google AI]]
- [Provided comprehensive 9-point summary covering all topics discussed]

### 37. [[User]]
- Can a block be a property of another block? Somehow? Inline
  - my block
    description:
    - blah blah this is the description
    - it is made of blocks

### 38. [[Google AI]]
- No - properties expect single-line values or links
- Parent-child relationship is the mechanism for nesting in Logseq
- **Correct structure**:
  ```markdown
  - This is the parent block
    - This is a child block, acting as description
      - This is a nested child block
  ```
- Can add type:: property to label relationships for querying
- **Alternatives**: Block references or embed blocks for linking without nesting

## Key Learnings

### Priority System Architecture
- Built-in priorities create `priority:: A` block properties
- Custom tags are just page references without special handling
- /A command provides consistency and native integration
- Custom /D command possible via config.edn

### Commands vs Templates
- config.edn commands = static text snippets only
- Templates enable dynamic input with `<% %>` placeholders
- Commands can trigger templates for flexibility
- Template syntax allows cursor positioning

### Organisation Strategies
- **Quick capture**: Tags (#painpoint)
- **Structured data**: Properties (type:: painpoint)
- **Visual hierarchy**: Nested tags (#painpoint/logseq)
- **Best practice**: Combine approaches with templates and custom commands

### Data Structure Insights
- Properties = single-line values only
- Parent-child = native nesting mechanism
- Block references = linking without nesting
- Embed blocks = display without structure

## Outcomes
- TODO Consider implementing custom /D command in config.edn
- TODO Set up templates for painpoint and learning capture
- TODO Design query system for type and topic filtering
- TODO Evaluate Power Tags plugin for automation
- TODO Document chosen workflow in personal knowledge base