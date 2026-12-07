// Responsible for deciding whether a request or response is eligible for caching.

// For example:
// - Only cache GET requests initially.
// - Don't cache requests with authorization.
// - Don't cache responses with Cache-Control: no-store.
// - Consider response status codes.