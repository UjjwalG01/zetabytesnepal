import time
from collections import defaultdict
from fastapi import HTTPException, Request, status


class SlidingWindowRateLimiter:
    """Lightweight in-memory IP rate limiter for public write endpoints.

    Uses ``request.client.host`` so spoofed ``X-Forwarded-For`` headers cannot
    bypass limits. Run Uvicorn with ``--proxy-headers --forwarded-allow-ips=<ip>``
    when deployed behind Nginx, Caddy, or a trusted load balancer.
    """

    def __init__(self, max_requests: int = 10, window_seconds: int = 300, max_keys: int = 5000) -> None:
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self.max_keys = max_keys
        self._hits: dict[str, list[float]] = defaultdict(list)

    def _prune_stale(self, cutoff: float) -> None:
        stale_keys = [ip for ip, timestamps in self._hits.items() if not timestamps or timestamps[-1] <= cutoff]
        for ip in stale_keys:
            self._hits.pop(ip, None)

    def check(self, request: Request) -> None:
        client_ip = request.client.host if request.client else "unknown"
        now = time.monotonic()
        cutoff = now - self.window_seconds

        if len(self._hits) > self.max_keys:
            self._prune_stale(cutoff)

        recent = [ts for ts in self._hits.get(client_ip, []) if ts > cutoff]
        if len(recent) >= self.max_requests:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Too many requests. Please wait a few minutes and try again.",
            )
        recent.append(now)
        self._hits[client_ip] = recent

    def reset(self) -> None:
        self._hits.clear()


lead_rate_limiter = SlidingWindowRateLimiter(max_requests=8, window_seconds=300)
login_rate_limiter = SlidingWindowRateLimiter(max_requests=12, window_seconds=300)
password_change_rate_limiter = SlidingWindowRateLimiter(max_requests=8, window_seconds=300)
