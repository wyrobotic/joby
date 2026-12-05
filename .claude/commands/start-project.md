Initialize a new project using the PACT framework.

First, read the CLAUDE.md file to understand the PACT framework and your role as orchestrator.

Then, ask the user for the following information to fill in the PROJECT CONFIGURATION section of CLAUDE.md:

1. **Project Overview**: What does this project do? What problem does it solve?
2. **Technology Stack**: What technologies will be used? (Framework, language, database, etc.)
3. **Project Structure**: What will the directory structure look like?
4. **Development Commands**: What commands will be used for dev, build, test, etc.?
5. **Environment Variables**: What environment variables are needed?

After gathering this information:
1. Update the PROJECT CONFIGURATION section in CLAUDE.md with the provided details
2. Update codebase-context.md with the project summary and architecture overview
3. Create the docs/preparation and docs/architecture folders if they don't exist
4. Configure the knowledge base: the KB folder is `Code_KB/{ProjectName}/` in the
   WyrOPS Obsidian vault (filesystem: `/Users/wyro/Library/CloudStorage/Dropbox-Personal/Obsidian/Claude/WyrOPS/Code_KB/{ProjectName}/`).
   Fill in the `KB & Protocol` section of `project-context.md` with the real project
   folder name, then create `Concepts/Developing/`, `Concepts/Ready/`, `Concepts/Shipped/`
   (each with `_index.md` where the protocol calls for one) and `Project/` in that
   folder if they don't exist. Confirm the folder name with the user first.
5. Provide a summary of the initialized project and suggest next steps (typically starting the Prepare phase)
