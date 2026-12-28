PROD ?= no

DO_ACCESS_KEY ?= $(shell cat .do-access-key-prod)
NAMESPACE = fn-f1a44419-c8a0-4cf5-b9af-d12c7a947ca8

ifneq (${PROD}, yes)
	NAMESPACE = gdscript-playground-devel
	DO_ACCESS_KEY ?= $(shell cat .do-access-key-devel)
endif

site:
	@make -C web

deploy: connect
	@doctl sls deploy functions

connect:
	@doctl sls connect ${NAMESPACE} --access-key ${DO_ACCESS_KEY}

.PHONY: site connect deploy
