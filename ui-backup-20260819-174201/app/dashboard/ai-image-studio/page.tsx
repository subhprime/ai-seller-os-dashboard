"use client";

import { useState } from "react";

type ImageResult = {
  imageUrl: string | null;
  revisedPrompt: string;
};

export default function AIImageStudioPage() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Realistic");
  const [imageModel, setImageModel] = useState("openai/gpt-image-1");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ImageResult | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  async function generateImagePrompt() {
    if (!prompt.trim()) {
  alert("Please enter product name");
  return;
}

if (!imageFile) {
  alert("Please upload a product image.");
  return;
}

    try {
      setLoading(true);
      setResult(null);

      const formData = new FormData();

formData.append("product", prompt);
formData.append("style", style);
formData.append("model", imageModel);

if (imageFile) {
  formData.append("image", imageFile);
}

const response = await fetch("/api/ai-image-studio", {
  method: "POST",
  body: formData,
});

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to Generate Images.");
      }

      setResult(data);
    } catch (err) {
      const error = err as Error;
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  const PromptCard = ({
    title,
    value,
  }: {
    title: string;
    value: string;
  }) => (
    <div className="border rounded-xl p-5 bg-white shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold">{title}</h3>

        <button
          onClick={() => navigator.clipboard.writeText(value)}
          className="px-3 py-1 rounded bg-blue-600 text-white"
        >
          Copy
        </button>
      </div>

      <p className="whitespace-pre-wrap text-sm text-gray-700">
        {value}
      </p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-8">

      <h1 className="text-3xl font-bold">
        AI Image Studio
      </h1>

      <p className="text-gray-500 mt-2">
        Generate professional eCommerce image prompts using Mesh AI.
      </p>

      <div className="mt-8 border rounded-xl p-6 space-y-5">

        <div>
          <label className="font-semibold">
            Product Name
          </label>

          <input
            className="w-full border rounded-lg p-3 mt-2"
            placeholder="Door Seal Strip"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <div className="mt-5">
  <label className="font-semibold">
    Product Image
  </label>

  <input
    type="file"
    accept="image/*"
    className="w-full border rounded-lg p-3 mt-2"
    onChange={(e) => setImageFile(e.target.files?.[0] || null)}
  />
</div>
        </div>

        <div>
          <div>
  <label className="font-semibold">
    AI Image Model
  </label>

  <select
    className="w-full border rounded-lg p-3 mt-2"
    value={imageModel}
    onChange={(e) => setImageModel(e.target.value)}
  >
    <option value="openai/gpt-image-1">
      OpenAI GPT Image
    </option>

    <option value="black-forest-labs/flux-pro">
      FLUX Pro
    </option>

    <option value="google/imagen-4">
      Google Imagen 4
    </option>

    <option value="google/gemini-2.5-flash-image">
      Gemini Flash Image
    </option>

    <option value="bria/bria-3.2">
      Bria 3.2
    </option>

    <option value="bytedance/seedream-4">
      Seedream 4
    </option>

    <option value="qwen/qwen-image">
      Qwen Image
    </option>
  </select>
</div>
          <label className="font-semibold">
            Image Style
          </label>

          <select
            className="w-full border rounded-lg p-3 mt-2"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
          >
            <option>Realistic</option>
            <option>Luxury</option>
            <option>Minimal</option>
            <option>Studio</option>
            <option>Lifestyle</option>
            <option>Amazon</option>
            <option>Meesho</option>
            <option>Flipkart</option>
          </select>
        </div>

        <button
          onClick={generateImagePrompt}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          {loading ? "Generating..." : "Generate Image"}
        </button>

      </div>
{result && (
  <div className="mt-8 rounded-xl border p-6">
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-xl font-bold">
        AI Image Preview
      </h2>

      {result.imageUrl && (
        <a
          href={result.imageUrl}
          download
          target="_blank"
          rel="noreferrer"
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          ⬇ Download Image
        </a>
      )}
    </div>

    {result.imageUrl ? (
      <img
        src={result.imageUrl}
        alt="Generated"
        className="w-full rounded-xl border"
      />
    ) : (
      <div className="flex items-center justify-center rounded-lg border-2 border-dashed p-10">
        <p className="text-gray-500">
          No image generated.
        </p>
      </div>
    )}

    <div className="mt-6">
      <h3 className="font-semibold mb-2">
        Revised Prompt
      </h3>

      <textarea
        readOnly
        value={result.revisedPrompt}
        className="w-full rounded-lg border p-3"
        rows={8}
      />
    </div>
  </div>
)}
      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

          

        </div>
      )}
    </div>
  );
}