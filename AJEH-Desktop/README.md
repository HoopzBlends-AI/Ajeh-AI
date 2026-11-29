# AJEH Desktop — Windows Local-First Foundation

AJEH is a local-first Windows desktop AI assistant. This first runnable foundation provides a native desktop chat window, Ollama connectivity, persistent local conversation history, model selection, and explicit confirmation before clearing stored conversations.

## Requirements
- Windows 10/11
- Python 3.10 or newer
- Ollama installed and running locally (https://ollama.com)
- At least one pulled model, for example: `ollama pull qwen3.5:4b`

## Run
1. Extract this repository.
2. Open PowerShell in `AJEH-Desktop`.
3. Run `py -m venv .venv`
4. Run `.venv\Scripts\Activate.ps1`
5. Run `py main.py`

The app uses only Python's standard library. It connects to Ollama at `http://127.0.0.1:11434` by default. Your chats are stored locally in `%LOCALAPPDATA%\AJEH\ajeh.sqlite3`.

## Configuration
Set environment variables before launch if needed:
- `OLLAMA_URL` — defaults to `http://127.0.0.1:11434`
- `AJEH_MODEL` — defaults to `qwen3.5:4b`

## Current scope and limitations
This is a runnable foundation, not yet the complete AJEH Agent OS. It does not execute shell commands, access files, send messages, or perform external actions. Tool execution, multi-agent orchestration, voice, installer packaging, and advanced permission workflows remain future milestones.

## Safety
The model endpoint is local by default. Do not expose Ollama or AJEH to a public network without appropriate authentication and hardening. Conversation history stays on this Windows machine.
