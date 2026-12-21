build: container
	mkdir -p bin
	podman run --rm -v "$(PWD)/bin:/godot/bin:Z" godot-builder

container:
	podman build -t godot-builder -f Containerfile .

.PHONY: build container
