"""Pack the studio geometry for one WebGL draw call. Invoked by studio.py."""
import gzip
import struct
from pathlib import Path

import bpy
from mathutils import Vector

scene = bpy.context.scene
positions = bytearray()
normals = bytearray()
colors = bytearray()
indices = bytearray()
vertices = {}

# Save the original silhouettes but simplify subpixel details and curved leads.
for obj in scene.objects:
    if obj.type == 'CURVE':
        obj.data.resolution_u = 6
        obj.data.bevel_resolution = 1
    for mod in obj.modifiers:
        if mod.type == 'BEVEL':
            if mod.width < .014:
                mod.show_viewport = False
            else:
                mod.segments = min(mod.segments, 3 if mod.width > .08 else 1)
        elif mod.type == 'SUBSURF':
            mod.show_viewport = False

def vertex(pos, normal, rgb):
    xyz = tuple(round(coord * 2048) for coord in pos)
    direction = tuple(round(coord * 127) for coord in normal)
    key = xyz, direction, rgb
    if key not in vertices:
        vertices[key] = len(vertices)
        positions.extend(struct.pack('<3h', *xyz))
        normals.extend(struct.pack('3b', *direction))
        colors.extend(bytes(rgb))
    indices.extend(struct.pack('<H', vertices[key]))

graph = bpy.context.evaluated_depsgraph_get()
for obj in sorted(scene.objects, key=lambda o: o.name):
    if obj.type not in ('MESH', 'CURVE', 'FONT') or obj.is_shadow_catcher:
        continue
    material = obj.data.materials[0]
    base = material.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value
    rgb = tuple(round(channel ** (1/2.2) * 255) for channel in base[:3])
    evaluated = obj.evaluated_get(graph)
    mesh = evaluated.to_mesh()
    world = obj.matrix_world
    rotation = world.to_3x3().inverted().transposed()
    for tri in mesh.loop_triangles:
        for index, loop in zip(tri.vertices, tri.loops):
            vertex(world @ mesh.vertices[index].co, (rotation @ mesh.corner_normals[loop].vector).normalized(), rgb)
    evaluated.to_mesh_clear()

# A transparent receiver for soft shadows. Zero is reserved for its color.
for x,y in [(-8,-8),(8,-8),(8,8),(-8,-8),(8,8),(-8,8)]:
    vertex((x,y,-.006), (0,0,1), (0,0,0))
data = struct.pack('<I', len(vertices)) + positions + normals + colors + indices
packed = gzip.compress(data, compresslevel=9, mtime=0)
Path('site/desk.bin').write_bytes(packed)
print('Desk export:', len(vertices), 'vertices,', len(indices)//6, 'triangles,', len(packed), 'bytes')
