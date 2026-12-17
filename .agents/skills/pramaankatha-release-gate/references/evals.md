# Evaluation fixtures

- Positive: A fixture with complete technical evidence is staged for review only.
- Negative: A changed candidate hash or missing rights/approval blocks release.
- Holdout: freeze a separate representative episode or synthetic case before the proposed edit; compare baseline and candidate using identical criteria.
- Evidence: record commands, actual output and hashes; subjective qualities require listening/viewing and owner review. These are specifications, not completed tests.

## Additional offline evaluation

- Positive: Decode 919 expected video frames with ordered timestamps after adding a shorter soundtrack.
- Negative: Report a truncated 917-frame derivative as a frame-preservation failure without altering it.
- Holdout: Mux longer audio onto a separate 30-frame fixture, preserving every video frame and rejecting an overwrite.
- Score expected failures, misses, false positives and regression outcomes separately. Record repeat defects and repair attempts only over comparable repeated tasks. Distinguish offline fixture and actual agent-run evidence.
