"""AJEH Desktop: local-first Windows chat client for Ollama."""
from __future__ import annotations

import json
import os
import queue
import sqlite3
import threading
import tkinter as tk
from datetime import datetime
from pathlib import Path
from tkinter import messagebox, ttk
from urllib.request import Request, urlopen
from urllib.error import URLError, HTTPError

APP_NAME = "AJEH"
OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://127.0.0.1:11434").rstrip("/")
DEFAULT_MODEL = os.environ.get("AJEH_MODEL", "qwen3.5:4b")
DATA_DIR = Path(os.environ.get("LOCALAPPDATA", str(Path.home()))) / "AJEH"
DB_PATH = DATA_DIR / "ajeh.sqlite3"


class Store:
    def __init__(self) -> None:
        DATA_DIR.mkdir(parents=True, exist_ok=True)
        self.db = sqlite3.connect(DB_PATH, check_same_thread=False)
        self.db.execute("""CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            role TEXT NOT NULL,
            content TEXT NOT NULL,
            created_at TEXT NOT NULL
        )""")
        self.db.commit()
        self.lock = threading.Lock()

    def add(self, role: str, content: str) -> None:
        with self.lock, self.db:
            self.db.execute(
                "INSERT INTO messages(role, content, created_at) VALUES (?, ?, ?)",
                (role, content, datetime.now().isoformat(timespec="seconds")),
            )

    def history(self, limit: int = 40) -> list[tuple[str, str]]:
        with self.lock:
            rows = self.db.execute(
                "SELECT role, content FROM messages ORDER BY id DESC LIMIT ?", (limit,)
            ).fetchall()
        return list(reversed(rows))

    def clear(self) -> None:
        with self.lock, self.db:
            self.db.execute("DELETE FROM messages")


class Ollama:
    def __init__(self, base_url: str) -> None:
        self.base_url = base_url

    def models(self) -> list[str]:
        req = Request(f"{self.base_url}/api/tags", headers={"Accept": "application/json"})
        with urlopen(req, timeout=5) as response:
            data = json.loads(response.read().decode("utf-8"))
        return [item.get("name", "") for item in data.get("models", []) if item.get("name")]

    def chat(self, model: str, messages: list[dict[str, str]]) -> str:
        payload = json.dumps({"model": model, "messages": messages, "stream": False}).encode()
        req = Request(
            f"{self.base_url}/api/chat", data=payload,
            headers={"Content-Type": "application/json"}, method="POST"
        )
        with urlopen(req, timeout=180) as response:
            data = json.loads(response.read().decode("utf-8"))
        return data.get("message", {}).get("content", "").strip() or "(The model returned an empty response.)"


class AJEHApp(tk.Tk):
    def __init__(self) -> None:
        super().__init__()
        self.title("AJEH — Local Intelligence")
        self.geometry("1100x760")
        self.minsize(820, 600)
        self.configure(bg="#0a1020")
        self.store = Store()
        self.ollama = Ollama(OLLAMA_URL)
        self.events: queue.Queue[tuple[str, str]] = queue.Queue()
        self.busy = False
        self._style()
        self._layout()
        self._restore_history()
        self.after(150, self._poll_events)
        self.after(300, self.refresh_models)

    def _style(self) -> None:
        style = ttk.Style(self)
        style.theme_use("clam")
        style.configure("TCombobox", fieldbackground="#18243a", background="#18243a",
                        foreground="#e7eefc", arrowcolor="#e7eefc")
        style.configure("TButton", padding=8, background="#263b5e", foreground="#ffffff")
        style.map("TButton", background=[("active", "#365889")])

    def _layout(self) -> None:
        header = tk.Frame(self, bg="#101b30", padx=22, pady=16)
        header.pack(fill="x")
        tk.Label(header, text="AJEH", bg="#101b30", fg="#7dd3fc",
                 font=("Segoe UI", 22, "bold")).pack(side="left")
        tk.Label(header, text="LOCAL INTELLIGENCE  /  PRIVATE BY DEFAULT",
                 bg="#101b30", fg="#9aabc4", font=("Segoe UI", 9, "bold")).pack(side="left", padx=18)
        self.status = tk.StringVar(value="Connecting to Ollama…")
        tk.Label(header, textvariable=self.status, bg="#101b30", fg="#a7f3d0",
                 font=("Segoe UI", 9)).pack(side="right")

        toolbar = tk.Frame(self, bg="#0a1020", padx=20, pady=12)
        toolbar.pack(fill="x")
        tk.Label(toolbar, text="MODEL", bg="#0a1020", fg="#91a4c2",
                 font=("Segoe UI", 9, "bold")).pack(side="left")
        self.model_var = tk.StringVar(value=DEFAULT_MODEL)
        self.model_box = ttk.Combobox(toolbar, textvariable=self.model_var, width=28, state="normal")
        self.model_box.pack(side="left", padx=10)
        ttk.Button(toolbar, text="Refresh models", command=self.refresh_models).pack(side="left")
        ttk.Button(toolbar, text="Clear conversation", command=self.clear_history).pack(side="right")

        body = tk.Frame(self, bg="#111c30", padx=18, pady=16)
        body.pack(fill="both", expand=True, padx=20, pady=(0, 12))
        self.chat = tk.Text(body, wrap="word", state="disabled", bg="#111c30", fg="#e5edf9",
                            insertbackground="white", relief="flat", padx=12, pady=12,
                            font=("Segoe UI", 11), spacing1=5, spacing3=9)
        self.chat.pack(fill="both", expand=True)
        self.chat.tag_configure("user", foreground="#7dd3fc", font=("Segoe UI", 10, "bold"))
        self.chat.tag_configure("assistant", foreground="#a7f3d0", font=("Segoe UI", 10, "bold"))
        self.chat.tag_configure("body", foreground="#e5edf9")

        compose = tk.Frame(self, bg="#0a1020", padx=20, pady=12)
        compose.pack(fill="x")
        self.input = tk.Text(compose, height=4, wrap="word", bg="#17243a", fg="#f4f7fb",
                             insertbackground="white", relief="flat", padx=12, pady=10,
                             font=("Segoe UI", 11))
        self.input.pack(side="left", fill="both", expand=True)
        self.input.bind("<Control-Return>", self._send_shortcut)
        self.send_button = ttk.Button(compose, text="Send  ➤", command=self.send)
        self.send_button.pack(side="left", padx=(12, 0), fill="y")
        tk.Label(self, text=f"Stored locally: {DB_PATH}    •    Ctrl+Enter to send",
                 bg="#0a1020", fg="#64748b", font=("Segoe UI", 8)).pack(anchor="w", padx=22, pady=(0, 10))

    def _append(self, role: str, content: str) -> None:
        self.chat.configure(state="normal")
        label = "YOU" if role == "user" else "AJEH"
        tag = "user" if role == "user" else "assistant"
        self.chat.insert("end", f"{label}\n", tag)
        self.chat.insert("end", content + "\n\n", "body")
        self.chat.see("end")
        self.chat.configure(state="disabled")

    def _restore_history(self) -> None:
        for role, content in self.store.history():
            self._append(role, content)

    def refresh_models(self) -> None:
        def work() -> None:
            try:
                models = self.ollama.models()
                self.events.put(("models", json.dumps(models)))
            except Exception as exc:
                self.events.put(("error", f"Cannot reach Ollama at {OLLAMA_URL}: {exc}"))
        threading.Thread(target=work, daemon=True).start()

    def send(self) -> None:
        if self.busy:
            return
        prompt = self.input.get("1.0", "end").strip()
        model = self.model_var.get().strip()
        if not prompt:
            return
        if not model:
            messagebox.showwarning("Choose a model", "Enter an installed Ollama model name.")
            return
        self.input.delete("1.0", "end")
        self._append("user", prompt)
        self.store.add("user", prompt)
        self.busy = True
        self.send_button.configure(state="disabled")
        self.status.set("AJEH is thinking…")
        messages = [{"role": role, "content": content} for role, content in self.store.history()]
        threading.Thread(target=self._ask_model, args=(model, messages), daemon=True).start()

    def _ask_model(self, model: str, messages: list[dict[str, str]]) -> None:
        try:
            answer = self.ollama.chat(model, messages)
            self.events.put(("answer", answer))
        except (HTTPError, URLError, TimeoutError, OSError, ValueError) as exc:
            self.events.put(("error", f"Ollama request failed: {exc}\nCheck that Ollama is running and the selected model is installed."))
        except Exception as exc:
            self.events.put(("error", f"Unexpected error: {exc}"))

    def _poll_events(self) -> None:
        try:
            while True:
                kind, value = self.events.get_nowait()
                if kind == "models":
                    models = json.loads(value)
                    self.model_box["values"] = models
                    if models and self.model_var.get() not in models:
                        self.model_var.set(models[0])
                    self.status.set(f"Ollama connected • {len(models)} model(s)")
                elif kind == "answer":
                    self._append("assistant", value)
                    self.store.add("assistant", value)
                    self.status.set("Ready • conversation saved locally")
                    self.busy = False
                    self.send_button.configure(state="normal")
                elif kind == "error":
                    self.status.set("Connection / request issue")
                    self._append("assistant", value)
                    self.busy = False
                    self.send_button.configure(state="normal")
        except queue.Empty:
            pass
        self.after(150, self._poll_events)

    def clear_history(self) -> None:
        if messagebox.askyesno("Clear local history", "Permanently delete this AJEH conversation from this PC?"):
            self.store.clear()
            self.chat.configure(state="normal")
            self.chat.delete("1.0", "end")
            self.chat.configure(state="disabled")
            self.status.set("Local conversation cleared")

    def _send_shortcut(self, _event: tk.Event) -> str:
        self.send()
        return "break"


if __name__ == "__main__":
    AJEHApp().mainloop()
