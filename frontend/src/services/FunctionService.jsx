export async function generateFunction(prompt, files) {
    const formData = new FormData();
    formData.append("prompt", prompt);
    files.forEach(file => formData.append("files", file));

    const response = await fetch(`${import.meta.env.VITE_API_URL}/ai/generate`, {
        method: "POST",
        body: formData,
    })

    if (!response.ok) {
        throw new Error("Failed to generate function");
    }

    const data = await response.json();
    return data.result;
}