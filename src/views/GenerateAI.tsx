import type { SubmitEvent } from "react";
import Markdown from "react-markdown";
import { useAppStore } from "../stores/useAppStore";

export default function GenerateAI() {
  const showNotification = useAppStore((state) => state.showNotification);
  const generateRecipe = useAppStore((state) => state.generateRecipe);
  const recipe = useAppStore((state) => state.recipe);
  const isGenerating = useAppStore((state) => state.isGenerating);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const prompt = form.get("prompt") as string;
    const promptTrimmed = prompt.trim();
    if (promptTrimmed === "") {
      showNotification({ text: "The search cannot be empty", error: true });
      return;
    }
    await generateRecipe(promptTrimmed);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
        Generate Recipe with AI
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col space-y-3 py-8 sm:py-10">
        <div className="relative">
          <input
            name="prompt"
            id="prompt"
            className="border bg-white p-4 pr-16 rounded-xl w-full border-slate-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 text-slate-900"
            placeholder="Generate a recipe with ingredients. E.g., a drink with tequila and strawberry."
          />
          <button
            type="submit"
            aria-label="Send"
            className={`cursor-pointer absolute top-1/2 right-3 -translate-y-1/2 text-pink-600 hover:text-pink-700 transition-colors ${isGenerating ? "cursor-not-allowed opacity-50" : ""}`}
            disabled={isGenerating}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-10 h-10"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m15 11.25-3-3m0 0-3 3m3-3v7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </button>
        </div>
      </form>

      {isGenerating && (
        <p className="animate-wiggle text-pink-600 font-semibold">
          Generating...
        </p>
      )}
      {recipe && (
        <div className="mt-4 p-6 sm:p-8 bg-white rounded-xl border border-slate-200 shadow-sm text-slate-800 leading-relaxed space-y-4">
          <Markdown
            components={{
              h1: ({ children }) => (
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {children}
                </h2>
              ),
              h2: ({ children }) => (
                <h3 className="text-xl font-bold text-slate-900 pt-2">
                  {children}
                </h3>
              ),
              h3: ({ children }) => (
                <h4 className="text-lg font-bold text-slate-900 pt-1">
                  {children}
                </h4>
              ),
              p: ({ children }) => <p className="text-slate-700">{children}</p>,
              strong: ({ children }) => (
                <strong className="font-bold text-slate-900">{children}</strong>
              ),
              ul: ({ children }) => (
                <ul className="list-disc list-inside space-y-1.5 text-slate-700 pl-2">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-inside space-y-1.5 text-slate-700 pl-2">
                  {children}
                </ol>
              ),
            }}
          >
            {recipe}
          </Markdown>
        </div>
      )}
    </div>
  );
}
