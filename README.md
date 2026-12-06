# Caching Reverse Proxy Server

A lightweight, HTTP-compliant reverse proxy server built with Node.js. It sits between clients and upstream backend services to forward traffic cleanly, sanitize hop-by-hop headers on both request and response paths, stream payloads with low memory overhead, and handle upstream errors gracefully.

## Features

### Core Forwarding & Streaming
* **Dynamic Request Forwarding:** Routes incoming client requests to configured upstream targets dynamically.
* **HTTP Method Support:** Full support for `GET` and `POST` requests (along with standard HTTP verbs).
* **Request & Response Streaming:** Pipes request and response bodies directly using Node.js streams to keep memory usage low even with large payloads.
* **Status Code Forwarding:** Preserves and forwards exact HTTP status codes returned by the upstream server.

### Header Sanitization & Handling (RFC 9110)
* **Request & Response Header Forwarding:** Transparently relays end-to-end headers between the client and the backend server.
* **Hop-by-Hop Header Filtering:** Strips standard RFC 9110 hop-by-hop headers (`Connection`, `Keep-Alive`, `Proxy-Authenticate`, `Proxy-Authorization`, `TE`, `Trailer`, `Transfer-Encoding`, `Upgrade`, `Proxy-Connection`) as well as any custom headers declared inside the `Connection` header on both incoming requests and outgoing responses.
* **Host Header Management:** Rewrites the `Host` header to match the target upstream server while preserving client routing metadata.

### Reliability & Error Handling
* **Upstream Error Handling:** Gracefully catches connection failures and timeouts, returning standard `502 Bad Gateway` and `504 Gateway Timeout` responses to the client without crashing the proxy.

---

## How It Works

```text
Client Request
      │
      ▼
[ Strip Request Hop-by-Hop Headers ]
      │
      ▼
[ Rewrite Host & Append Proxy Headers ]
      │
      ▼
[ Stream Request & Body to Upstream ] ──(Failure/Timeout)──► 502 / 504 Error
      │
      ▼
[ Strip Response Hop-by-Hop Headers ]
      │
      ▼
[ Forward Status Code, Headers & Stream Body to Client ]
```

---

## Getting Started

### Prerequisites
* [Node.js](https://nodejs.org) (v18+ recommended)

### Installation
```bash
git clone https://github.com<username>/caching-reverse-proxy-server.git
cd caching-reverse-proxy-server
npm install
```

### Configuration
Create a `.env` file or update your configuration file with your proxy and upstream target details:
```env
PORT=8080
TARGET_URL=http://localhost:4000
REQUEST_TIMEOUT=5000
```

### Running the Server
```bash
npm start
```

---

## Roadmap
* [x] Core HTTP forwarding (`GET` & `POST`)
* [x] Request & response stream piping
* [x] Bidirectional hop-by-hop header filtering
* [x] `502 Bad Gateway` and `504 Gateway Timeout` error handling
* [ ] HTTP response caching layer (`Cache-Control` / `ETag` support)
* [ ] Cache invalidation & TTL management
* [ ] Load balancing across multiple upstream targets

---

## Author

Siddhant Sharma 
