import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Ink = "orange" | "pink" | "green" | "purple";

export const inks: { id: Ink; color: string; label: string }[] = [
  { id: "orange", color: "#e4572e", label: "Ember" },
  { id: "pink", color: "#e8558e", label: "Rose" },
  { id: "green", color: "#2f7d5b", label: "Moss" },
  { id: "purple", color: "#6c4ce0", label: "Iris" },
];

const STORAGE_KEY = "eyoal:ink";

type InkContextValue = {
  ink: Ink;
  setInk: (ink: Ink) => void;
};

const InkContext = createContext<InkContextValue>({
  ink: "orange",
  setInk: () => {},
});

function readInk(): Ink {
  if (typeof document === "undefined") return "orange";
  const attr = document.documentElement.dataset.ink;
  if (attr === "pink" || attr === "green" || attr === "purple") return attr;
  return "orange";
}

export function InkProvider({ children }: { children: ReactNode }) {
  const [ink, setInkState] = useState<Ink>(readInk);

  useEffect(() => {
    document.documentElement.dataset.ink = ink;
    try {
      localStorage.setItem(STORAGE_KEY, ink);
    } catch {
      /* ignore */
    }
  }, [ink]);

  const setInk = useCallback((next: Ink) => setInkState(next), []);

  const value = useMemo(() => ({ ink, setInk }), [ink, setInk]);

  return <InkContext.Provider value={value}>{children}</InkContext.Provider>;
}

export function useInk() {
  return useContext(InkContext);
}
