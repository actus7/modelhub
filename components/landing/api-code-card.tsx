"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DEFAULT_MODEL_ID } from "@/lib/defaults";

const API_BASE = "https://www.modelhub.com.br/v1";
const COPIED_RESET_MS = 2000;

const SNIPPETS = {
  curl: {
    label: "cURL",
    code: `curl ${API_BASE}/chat/completions \\
  -H "Authorization: Bearer $MODELHUB_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${DEFAULT_MODEL_ID}",
    "messages": [{"role": "user", "content": "Olá!"}]
  }'`,
  },
  python: {
    label: "Python",
    code: `import os
from openai import OpenAI

client = OpenAI(
    base_url="${API_BASE}",
    api_key=os.environ["MODELHUB_KEY"],
)

r = client.chat.completions.create(
    model="${DEFAULT_MODEL_ID}",
    messages=[{"role": "user", "content": "Olá!"}],
)
print(r.choices[0].message.content)`,
  },
  javascript: {
    label: "JavaScript",
    code: `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "${API_BASE}",
  apiKey: process.env.MODELHUB_KEY,
});

const r = await client.chat.completions.create({
  model: "${DEFAULT_MODEL_ID}",
  messages: [{ role: "user", content: "Olá!" }],
});
console.log(r.choices[0].message.content);`,
  },
} as const;

type SnippetLanguage = keyof typeof SNIPPETS;

const LANGUAGES = Object.keys(SNIPPETS) as SnippetLanguage[];

function isSnippetLanguage(value: string): value is SnippetLanguage {
  return value in SNIPPETS;
}

export function ApiCodeCard() {
  const [language, setLanguage] = useState<SnippetLanguage>("python");
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    void navigator.clipboard.writeText(SNIPPETS[language].code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), COPIED_RESET_MS);
    });
  }

  return (
    <Card className="h-[420px] gap-0 overflow-hidden rounded-3xl py-0">
      <Tabs
        value={language}
        onValueChange={(value) => isSnippetLanguage(value) && setLanguage(value)}
        className="flex h-full flex-col gap-0"
      >
        <div className="flex items-center justify-between border-b px-3 py-2.5">
          <TabsList>
            {LANGUAGES.map((lang) => (
              <TabsTrigger key={lang} value={lang}>
                {SNIPPETS[lang].label}
              </TabsTrigger>
            ))}
          </TabsList>
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? "Copiado" : "Copiar"}
          </Button>
        </div>
        {LANGUAGES.map((lang) => (
          <TabsContent key={lang} value={lang} className="min-h-0 flex-1">
            <pre className="h-full overflow-auto bg-slate-950 px-6 py-5 font-mono text-[13px] leading-relaxed text-slate-100">
              <code>{SNIPPETS[lang].code}</code>
            </pre>
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  );
}
