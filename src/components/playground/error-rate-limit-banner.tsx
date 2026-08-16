"use client";

export interface PlaygroundError {
  statusCode: number | null;
  message: string | null;
}

interface ErrorRateLimitBannerProps {
  error: PlaygroundError | null;
  onDismiss?: () => void;
}

export function ErrorRateLimitBanner({ error, onDismiss }: ErrorRateLimitBannerProps) {
  if (!error || !error.message) return null;

  const isRateLimit = error.statusCode === 429;
  const isUnauthorized = error.statusCode === 401;
  const isUnavailable = error.statusCode === 503;

  return (
    <div
      className={`border p-4 font-terminal ${
        isRateLimit
          ? "border-[#E87A2A] bg-[#0C0804] text-[#E87A2A]"
          : isUnauthorized
          ? "border-[#8B2500] bg-[#0A0505] text-[#8B2500]"
          : "border-[#8B2500] bg-black text-[#8B2500]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-xs uppercase tracking-wider">
              {isRateLimit
                ? "[ HTTP 429 // RATE CONFINEMENT EXCEEDED ]"
                : isUnauthorized
                ? "[ HTTP 401 // ADMISSION REFUSED ]"
                : isUnavailable
                ? "[ HTTP 503 // SILICON UNREACHABLE ]"
                : `[ ERROR CODE ${error.statusCode || "UNKNOWN"} ]`}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[#F4F4F4]">
            {typeof error.message === "string" ? error.message : JSON.stringify(error.message)}
          </p>

          {/* Actionable Advice */}
          <div className="text-[10px] text-[#808692] border-t hairline-chalk pt-2">
            <span className="text-[#F4F4F4] uppercase font-bold">REMEDY:</span>{" "}
            {isRateLimit
              ? "The Token Bucket limiter enforces a burst of 5 requests and refill rate of 1 token / 2.0s per tenant. Quell requests and await refill."
              : isUnauthorized
              ? "Furnish a signed RS256 Bearer JWT token in the right-hand authentication panel containing a valid tenant_id claim."
              : isUnavailable
              ? "Ensure at least one compute node is advertising this model over the Zenoh mesh."
              : "Verify local Node API status or Scheduler gateway reachability."}
          </div>
        </div>

        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-xs text-[#808692] hover:text-[#F4F4F4] shrink-0 p-1 transition-none"
          >
            [DISMISS]
          </button>
        )}
      </div>
    </div>
  );
}

