import time
from collections import defaultdict
from fastapi import HTTPException, Request, status


class SlidingWindowRateLimiter:
    """Lightweight in-memory IP rate limiter for public write endpoints."""

    def __init__(self, max_requests: int = 10, window_seconds: int = 300) -> None:
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._hits: dict[str, list[float]] = defaultdict(list)

    def check(self, request: Request) -> None:
        client_ip = (
            request.headers.get("x-forwarded-for", "").split(",")[0].strip()
            or (request.client.host if request.client else "unknown")
        )
        now = time.monotonic()
        cutoff = now - self.window_seconds
        recent = [ts for ts in self._hits[client_ip] if ts > cutoff]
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
