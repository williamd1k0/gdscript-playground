import { completeFromList, ifNotIn } from "@codemirror/autocomplete";
import { syntaxTree } from "@codemirror/language";
import { gdscriptLanguage } from "@fazelstudio/codemirror-lang-gdscript";

function options(type, words) {
	return words.trim().split(/\s+/).map(label => ({ label, type }));
}

const words = completeFromList([
	...options("keyword", `
		and as assert await break breakpoint class class_name const continue elif else
		enum extends for func if in is match not or pass return self signal static
		super var void while
	`),
	...options("constant", "true false null PI TAU INF NAN"),
	...options("type", `
		bool int float String StringName NodePath Array Dictionary Callable Variant Signal
		Vector2 Vector2i Vector3 Vector3i Vector4 Vector4i Rect2 Rect2i Transform2D
		Transform3D Basis Quaternion Plane AABB Projection Color RID Object RefCounted
		Resource Node Node2D Node3D Camera2D Camera3D CharacterBody2D CharacterBody3D
		Sprite2D Sprite3D AudioStreamPlayer AnimationPlayer Timer Tween SceneTree Input
		Engine OS DisplayServer RenderingServer PhysicsServer2D PhysicsServer3D AudioServer
		PackedScene PackedByteArray PackedInt32Array PackedInt64Array PackedFloat32Array
		PackedFloat64Array PackedStringArray PackedVector2Array PackedVector3Array
		PackedVector4Array PackedColorArray
	`),
	...options("function", `
		abs ceil clamp cos deg_to_rad floor is_instance_valid len lerp max min
		move_toward pow print print_debug printerr prints push_error push_warning
		rad_to_deg randf randf_range randi randi_range randomize range round sign sin
		sqrt str tan type_string typeof
	`),
]);

const annotations = completeFromList(options("annotation", `
	@tool @icon @export @export_range @export_enum @export_file @export_dir
	@export_multiline @export_flags @export_group @export_subgroup @export_category
	@onready @static_unload @warning_ignore @rpc @abstract @export_tool_button @export_storage
`));

function scriptFunctions(state) {
	const functions = [];
	for (const definition of syntaxTree(state).topNode.getChildren("FunctionDefinition")) {
		const name = definition.getChild("VariableName");
		if (name) functions.push({label: state.sliceDoc(name.from, name.to), type: "function"});
	}
	return functions;
}

export const gdscriptCompletions = gdscriptLanguage.data.of({
	autocomplete: ifNotIn(["Comment", "DocComment", "String", "StringName"], context => {
		if (context.matchBefore(/@\w*/)) return annotations(context);
		if (context.matchBefore(/\bself\.\w*/)) {
			return completeFromList(scriptFunctions(context.state))(context);
		}
		if (context.matchBefore(/\.\w*|\b\d\w*/)) return null;
		const result = words(context);
		if (!result) return null;
		return {...result, options: result.options.concat(scriptFunctions(context.state))};
	}),
});
