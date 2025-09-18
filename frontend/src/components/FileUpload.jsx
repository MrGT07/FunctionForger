import { useState } from "react";
import Prism from "prismjs";
import { generateFunction } from "../services/FunctionService";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypePrism from "rehype-prism-plus";

const FileUpload = () => {
  const [files, setFiles] = useState([]);
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selected]);
    e.target.value = null;
  };

  const handleRemoveFile = (fileName) => {
    setFiles((prev) => prev.filter((f) => f.name !== fileName));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt || files.length === 0) {
      alert("Please enter a prompt and upload at least one file.");
      return;
    }

    const formData = new FormData();
    formData.append("prompt", prompt);
    for (const file in files) {
      formData.append("files", file);
    }

    try {
      setLoading(true);
      setResult("");
      const response = await generateFunction(prompt, files);
      setResult(response);
      setTimeout(() => Prism.highlightAll(), 0);
    } catch (error) {
      console.error(error);
      setResult("⚠️ Error occurred while generating function.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>⚡Function Forger⚡</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label htmlFor="prompt" style={styles.label}>
            📝 Your Function Idea
          </label>
          <textarea
            id="prompt"
            placeholder="Describe what you want to build..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows="5"
            style={styles.textarea}
          />

          <span style={styles.label}>📂 Reference Files</span>
          <div
            style={{ display: "flex", gap: "10px", justifyContent: "center" }}
          >
            <label
              htmlFor="files"
              type="button"
              disabled={loading}
              style={styles.uploadButton}
            >
              <span style={styles.plusIcon}>➕</span> Add Files
            </label>
            <button type="submit" disabled={loading} style={styles.button}>
              {loading ? "⏳ Generating..." : "🚀 Generate Function"}
            </button>
          </div>
          <input
            id="files"
            type="file"
            multiple
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
          {files.length > 0 && (
            <ul style={styles.fileList}>
              {files.map((f) => (
                <li key={f.name} style={styles.fileItem}>
                  ✔ {f.name}
                  <button
                    type="button"
                    style={styles.removeButton}
                    onClick={() => handleRemoveFile(f.name)}
                  >
                    ✖
                  </button>
                </li>
              ))}
            </ul>
          )}
        </form>

        {result && (
            <div style={styles.resultBox}>
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypePrism]}
                >
                    {result}
                </ReactMarkdown>
            </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#1e1e1e",
    padding: "20px",
  },
  card: {
    background: "#2c2c2c",
    color: "#f1f1f1",
    padding: "30px",
    borderRadius: "12px",
    width: "600px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
  },
  title: {
    marginBottom: "20px",
    fontSize: "24px",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "bold",
    marginBottom: "5px",
  },
  textarea: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #444",
    background: "#1e1e1e",
    color: "#f1f1f1",
    resize: "vertical",
  },
  button: {
    background: "#7d63f3ff",
    color: "#fff",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    transition: "0.3s",
  },
  uploadButton: {
    border: "none",
    gap: "8px",
    background: "#f36363ff",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
    transition: "0.3s",
  },
  resultBox: {
    marginTop: "30px",
    padding: "20px",
    background: "#1e1e1e",
    borderRadius: "10px",
    border: "1px solid #444",
    width: "100%",
  },
  resultTitle: {
    marginBottom: "10px",
  },
  codeBlock: {
    fontSize: "14px",
    maxHeight: "400px",
    overflowY: "auto",
  },
  plusIcon: {
    fontSize: "16px",
  },
  fileList: {
    listStyle: "none",
    paddingLeft: "10px",
    marginTop: "10px",
    color: "#b5e853",
    fontSize: "14px",
  },
  fileItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "5px",
    background: "#2a2a2a",
    padding: "6px 10px",
    borderRadius: "6px",
  },
  removeButton: {
    marginLeft: "10px",
    background: "transparent",
    border: "none",
    color: "#ff4d4f",
    cursor: "pointer",
    fontSize: "14px",
  },
};

export default FileUpload;
