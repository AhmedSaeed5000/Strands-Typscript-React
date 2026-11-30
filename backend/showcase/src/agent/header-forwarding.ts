// ADDED: tools.ts imports `forwardingFetch` from "./header-forwarding.js", never shown.
// Stand-in: a plain fetch (the Code-tab comment says it is "byte-identical to a plain
// fetch when no x-* are in scope", which is always the case in this harness).
export const forwardingFetch: typeof fetch = (input, init) => fetch(input, init);
