# Taste

## Workflow & Prioritization
- Wants the core reported problem fixed first and everything else (secondary config cleanups, tangential experiments) deferred until it works: "You can fix all these things after fixing my main core issue." Confidence: 0.8
- Grants broad autonomy on how to implement a fix and doesn't want to be consulted on approach — "please do whatever you want. I just want to fix everything" — so pick the correct path yourself and report results, not options. Confidence: 0.65

## Debugging & Verification
- Expects the agent to actively drive the running app (including taking control of the browser / reproducing the failing click flow) to observe a UI or runtime bug first-hand, rather than only reasoning from the pasted stack trace. Confidence: 0.7
- Wants the underlying root cause explained along with the fix ("why am I getting this issue?") and prefers a proper fix over a band-aid. Confidence: 0.65
