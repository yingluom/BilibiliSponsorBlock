// Firefox 140+ provides ResizeObserver without the polyfill's dynamic global detection.
export default globalThis.ResizeObserver;
