import { createContext } from "react";

import type { HostIntent } from "./hostIntent.type";

export const HostIntentContext = createContext<HostIntent | null>(null);
