"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

// A search box that applies on submit, so it does not fire a request on every keystroke.
export function SearchInput({
  value,
  onSearch,
  placeholder = "Search...",
}: {
  value: string;
  onSearch: (value: string) => void;
  placeholder?: string;
}) {
  const [text, setText] = useState(value);

  function submit(e: FormEvent) {
    e.preventDefault();
    onSearch(text.trim());
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        className="max-w-xs"
      />
      <Button type="submit" variant="secondary">
        Search
      </Button>
    </form>
  );
}
