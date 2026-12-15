"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface SketchNoteContextValue {
  showNotes: boolean;
  toggleNotes: () => void;
  setShowNotes: (value: boolean) => void;
}

const SketchNoteContext = createContext<SketchNoteContextValue>({
  showNotes: true,
  toggleNotes: () => {},
  setShowNotes: () => {},
});

export interface SketchNoteProviderProps {
  children: ReactNode;
  defaultShowNotes?: boolean;
}

/**
 * Provides global toggle state for handwritten director margin annotations
 * across The Annotated Studio Sketchbook layout.
 */
export function SketchNoteProvider({
  children,
  defaultShowNotes = true,
}: SketchNoteProviderProps) {
  const [showNotes, setShowNotes] = useState<boolean>(defaultShowNotes);

  const toggleNotes = useCallback(() => {
    setShowNotes((prev) => !prev);
  }, []);

  const value = useMemo<SketchNoteContextValue>(
    () => ({
      showNotes,
      toggleNotes,
      setShowNotes,
    }),
    [showNotes, toggleNotes]
  );

  return (
    <SketchNoteContext.Provider value={value}>
      {children}
    </SketchNoteContext.Provider>
  );
}

/**
 * Reads and toggles visibility of interactive sketchbook margin notes.
 */
export function useSketchNotes(): SketchNoteContextValue {
  return useContext(SketchNoteContext);
}
