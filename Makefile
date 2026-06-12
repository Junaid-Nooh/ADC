.PHONY: dev stop restart build lint typecheck check clean fresh killall help

PORT ?= 3000

# Each git worktree gets its own .next-<name> dir so parallel dev servers don't conflict.
# Main repo (basename == ADC) keeps the default ".next" so existing caches aren't broken.
_WT_NAME     := $(shell basename $$(git rev-parse --show-toplevel 2>/dev/null))
DIST_DIR     := $(if $(filter ADC,$(_WT_NAME)),.next,.next-$(_WT_NAME))
NEXT_ENV     := NEXT_DIST_DIR=$(DIST_DIR)

# Start the dev server
dev:
	cd frontend && $(NEXT_ENV) npm run dev -- -p $(PORT)

# Kill anything on PORT
stop:
	@lsof -ti:$(PORT) | xargs kill -9 2>/dev/null && echo "Stopped :$(PORT)." || echo "Nothing running on :$(PORT)."

# Kill then restart
restart: stop
	@sleep 0.5
	cd frontend && $(NEXT_ENV) npm run dev -- -p $(PORT)

# Production build
build:
	cd frontend && $(NEXT_ENV) npm run build

# Lint
lint:
	cd frontend && npm run lint

# TypeScript type check
typecheck:
	cd frontend && node_modules/.bin/tsc --noEmit

# Quality checks (run before PRs)
check: lint typecheck
	@echo "All checks passed."

# Delete the Next.js build cache for this worktree
clean:
	rm -rf frontend/$(DIST_DIR)
	@echo "Cleared frontend/$(DIST_DIR). Run 'make dev' to rebuild."

# Kill every next dev process on the machine (cleans up orphaned worktree servers)
killall:
	@pkill -f "next dev" 2>/dev/null && echo "Killed all next dev processes." || echo "No next dev processes running."

# Kill server, wipe cache, restart fresh (use after major route changes)
fresh: stop clean
	@sleep 0.5
	cd frontend && $(NEXT_ENV) npm run dev -- -p $(PORT)

help:
	@echo ""
	@echo "  make dev              Start dev server (default :3000)"
	@echo "  make dev PORT=3001    Start dev server on :3001"
	@echo "  make stop             Kill dev server on PORT"
	@echo "  make stop PORT=3001   Kill dev server on :3001"
	@echo "  make restart          Kill and restart (respects PORT)"
	@echo "  make fresh            Kill + wipe .next cache + restart (use after route changes)"
	@echo "  make clean            Wipe .next cache only"
	@echo "  make build            Production build"
	@echo "  make lint             ESLint"
	@echo "  make typecheck        TypeScript check"
	@echo "  make check            lint + typecheck"
	@echo "  make killall          Kill ALL next dev processes (any port, any worktree)"
	@echo "  DIST_DIR=$(DIST_DIR)  (auto-detected from worktree name)"
	@echo ""
