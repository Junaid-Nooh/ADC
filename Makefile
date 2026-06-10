.PHONY: dev stop restart build lint typecheck i18n rtl ds help

# Start the dev server
dev:
	cd frontend && npm run dev

# Kill anything on port 3000
stop:
	@lsof -ti:3000 | xargs kill -9 2>/dev/null && echo "Stopped." || echo "Nothing running on :3000."

# Kill then restart
restart: stop
	@sleep 0.5
	cd frontend && npm run dev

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

help:
	@echo ""
	@echo "  make dev        Start dev server (localhost:3000)"
	@echo "  make stop       Kill dev server"
	@echo "  make restart    Kill and restart dev server"
	@echo "  make build      Production build"
	@echo "  make lint       ESLint"
	@echo "  make typecheck  TypeScript check"
	@echo "  make check      lint + typecheck"
	@echo ""
