# Beta CLI Agent (Setup)

The command-line foundation for an AI agent, built while learning agentic AI with Node.js.

This stage covers **only the CLI setup**. Chat and agent behaviour are not implemented yet.

## What it does

- Adds a `beta` command you can run from any terminal
- Asks for your [Groq API key](https://console.groq.com/keys) on the first run
- Saves the key in `~/.beta/settings.json`, outside the project folder
- Checks the saved key against the Groq API
- Asks again if Groq rejects the key

## Requirements

- Node.js 20 or later
- A Groq API key

## Setup

```bash
git clone https://github.com/<your-username>/beta-cli-agent.git
cd beta-cli-agent
npm install
npm link
beta
```

To run it without linking: `node cli.js`

## Project structure

```
cli.js                  Entry point for the beta command
src/
  main.js               Startup flow: get, save and check the key
  utils/
    constant.js         Config folder paths
    file.utils.js       Settings file and key validation
    readline.js         Terminal input
```

## Reset the saved key

Delete `~/.beta/settings.json` and run `beta` again.

The key is stored as plain text, so do not share that file.

## What I learned

- Turning a Node script into a global command with `bin` and `npm link`
- Why user settings belong in the home directory, not in a project `.env`
- Using `readline/promises` to await terminal input
- Validating an API key and handling 401 and 403 responses

## Next steps

- [ ] Add a chat loop
- [ ] Build the agent with LangGraph and Groq
- [ ] Add tools