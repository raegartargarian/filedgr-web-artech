// src/containers/global/Web3AuthProvider.tsx
//
// The Web3Auth (v11) session lifecycle — async rehydration on refresh, user
// normalization, login/logout — lives in @filedgr/web-core/auth. Artech's
// env/chain configuration (./web3AuthOptions) is injected through the core
// provider's `buildOptions` prop, and the context hook is re-exported so
// existing imports (`@/containers/global/Web3AuthProvider`) keep working.
import {
  Web3AuthProvider as CoreWeb3AuthProvider,
  useWeb3Auth,
} from "@filedgr/web-core/auth";
import type { ReactNode } from "react";
import { buildWeb3AuthOptions } from "./web3AuthOptions";

export { useWeb3Auth };

// HashRouter: the route is the URL fragment. Module-level so the provider's
// `login` keeps a stable identity.
const getReturnPath = () => window.location.hash.slice(1) || "/";

export const Web3AuthProvider = ({ children }: { children: ReactNode }) => (
  <CoreWeb3AuthProvider
    buildOptions={buildWeb3AuthOptions}
    // Sign-in navigates this tab instead of opening a popup; the provider
    // sets uiConfig.uxMode, and <PostLoginRedirect> returns to the route the
    // user was on.
    loginMode="redirect"
    getReturnPath={getReturnPath}
    // The previous provider cleared all of localStorage on logout.
    preserveOnLogout={[]}
  >
    {children}
  </CoreWeb3AuthProvider>
);
