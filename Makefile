.PHONY: dev stop restart build lint typecheck check clean fresh help

PORT ?= 3000

# Start the dev server
dev:
	cd frontend && npm run dev -- -p $(PORT)

# Kill anything on PORT
stop:
	@lsof -ti:$(PORT) | xargs kill -9 2>/dev/null && echo "Stopped :$(PORT)." || echo "Nothing running on :$(PORT)."

# Kill then restart
restart: stop
	@sleep 0.5
	cd frontend && npm run dev -- -p $(PORT)

# Production build
build:
	cd frontend && npm run build

# Lint
lint:
	cd frontend && npm run lint

# TypeScript type check
typecheck:
	cd frontend && node_modules/.bin/tsc --noEmit

# Quality checks (run before PRs)
check: lint typecheck
	@echo "All checks passed."

# Delete the Next.js build cache (fixes stale route/type errors after large restructures)
clean:
	rm -rf frontend/.next
	@echo "Build cache cleared. Run 'make dev' to rebuild."

# Kill server, wipe cache, restart fresh (use after major route changes)
fresh: stop clean
	@sleep 0.5
	cd frontend && npm run dev -- -p $(PORT)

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
	@echo ""
