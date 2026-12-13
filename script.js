* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  background-color: #090d16;
  color: #f8fafc;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.card {
  background-color: #111827;
  padding: 2rem;
  border-radius: 20px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 25px 45px rgba(0, 0, 0, 0.5);
  border: 1px solid #1f2937;
}

h1 {
  text-align: center;
  font-size: 1.5rem;
  color: #38bdf8;
  margin-bottom: 1.25rem;
}

.preview {
  width: 100%;
  height: 180px;
  border-radius: 14px;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #38bdf8, #a855f7);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.color-pickers {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.color-pickers label {
  background-color: #1e293b;
  padding: 0.75rem;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
}

input[type="color"] {
  border: none;
  width: 34px;
  height: 34px;
  background: transparent;
  cursor: pointer;
}

.angle-control {
  margin-bottom: 1.25rem;
}

.angle-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

#angle-val {
  color: #38bdf8;
}

input[type="range"] {
  width: 100%;
  accent-color: #38bdf8;
  cursor: pointer;
}

.code-box {
  background-color: #020617;
  padding: 0.9rem 1rem;
  border-radius: 10px;
  border: 1px solid #1e293b;
  margin-bottom: 1.25rem;
  font-size: 0.85rem;
  color: #cbd5e1;
  word-break: break-all;
}

.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

button {
  padding: 0.8rem;
  border: none;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

button:hover {
  opacity: 0.9;
}

.primary {
  background-color: #38bdf8;
  color: #020617;
}

.secondary {
  background-color: #1e293b;
  color: #f8fafc;
}
