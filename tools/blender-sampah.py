"""Builds low-poly 'sampah berserakan' (scattered trash) prop for Hirup.
Run: blender --background --python tools/blender-sampah.py
Outputs: assets/sampah-berserakan.blend, .glb, .png (preview)
"""
import bpy, bmesh, math, random, os
from mathutils import Vector, Euler

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets")
random.seed(7)

# --- clear scene ---
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
for m in list(bpy.data.materials):
    bpy.data.materials.remove(m)

col = bpy.data.collections.new("Sampah")
bpy.context.scene.collection.children.link(col)

PALETTE = {
    'hijau': (0x2f/255, 0x6b/255, 0x52/255, 1),
    'hijau_tua': (0x1f/255, 0x4f/255, 0x3a/255, 1),
    'tanah': (0xd9/255, 0xc7/255, 0x9a/255, 1),
    'kardus': (0x8a/255, 0x5a/255, 0x3a/255, 1),
    'hitam': (0x1d/255, 0x20/255, 0x23/255, 1),
    'biru': (0x2c/255, 0x5d/255, 0x9c/255, 1),
    'putih': (0xf2/255, 0xf2/255, 0xea/255, 1),
    'merah': (0xa3/255, 0x4a/255, 0x32/255, 1),
    'kaleng': (0xb8/255, 0xbc/255, 0xc0/255, 1),
    'kuning': (0xd9/255, 0xa8/255, 0x2b/255, 1),
}

def mat(key):
    m = bpy.data.materials.get(key)
    if not m:
        m = bpy.data.materials.new(key)
        m.use_nodes = True
        bsdf = m.node_tree.nodes.get("Principled BSDF")
        bsdf.inputs["Base Color"].default_value = PALETTE[key]
        bsdf.inputs["Roughness"].default_value = 0.85
        bsdf.inputs["Metallic"].default_value = 0.6 if key == 'kaleng' else 0.0
    return m

def add_mesh(name, verts, faces, material):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    ob = bpy.data.objects.new(name, me)
    col.objects.link(ob)
    ob.data.materials.append(mat(material))
    return ob

def shell(name, material, fn, seg=8, rings=5):
    """Generic low-poly surface of revolution."""
    verts, faces = [], []
    for r in range(rings + 1):
        t = r / rings
        rad, z = fn(t)
        for s in range(seg):
            a = 2 * math.pi * s / seg
            verts.append((rad * math.cos(a), rad * math.sin(a), z))
    for r in range(rings):
        for s in range(seg):
            a = r * seg + s
            b = r * seg + (s + 1) % seg
            faces.append((a, b, b + seg, a + seg))
    return add_mesh(name, verts, faces, material)

def box(name, sx, sy, sz, material):
    hx, hy, hz = sx / 2, sy / 2, sz / 2
    v = [(-hx,-hy,-hz),(hx,-hy,-hz),(hx,hy,-hz),(-hx,hy,-hz),
         (-hx,-hy,hz),(hx,-hy,hz),(hx,hy,hz),(-hx,hy,hz)]
    f = [(0,1,2,3),(4,7,6,5),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)]
    return add_mesh(name, v, f, material)

def lump(name, radius, material, flatten=0.7, roughness=0.22, seed=1, seg=8, rings=5):
    """Crumpled blob (plastic bag / paper ball)."""
    rnd = random.Random(seed)
    verts, faces = [], []
    for r in range(rings + 1):
        phi = math.pi * r / rings
        for s in range(seg):
            th = 2 * math.pi * s / seg
            n = 1 + rnd.uniform(-roughness, roughness)
            x = radius * n * math.sin(phi) * math.cos(th)
            y = radius * n * math.sin(phi) * math.sin(th)
            z = radius * n * math.cos(phi) * flatten
            verts.append((x, y, z))
    for r in range(rings):
        for s in range(seg):
            a = r * seg + s
            b = r * seg + (s + 1) % seg
            faces.append((a, a + seg, b + seg, b))
    return add_mesh(name, verts, faces, material)

def place(ob, x, y, yaw=0.0, tilt=0.0, roll=0.0, z=None):
    ob.rotation_euler = Euler((tilt, roll, yaw), 'XYZ')
    if z is None:
        z = 0.02
    ob.location = (x, y, z)
    return ob

def bottle(name, material='hijau', lying=True, yaw=0.0, x=0, y=0):
    b = shell(name + "_body", material,
              lambda t: (0.045 * (0.75 + 0.25 * math.sin(math.pi * t)) if t < 0.8 else 0.018, t * 0.20), seg=8, rings=4)
    b.data.materials.clear(); b.data.materials.append(mat(material))
    cap = shell(name + "_cap", 'biru', lambda t: (0.02, 0.19 + t * 0.025), seg=8, rings=1)
    bpy.ops.object.select_all(action='DESELECT')
    for o in (b, cap):
        o.select_set(True)
    bpy.context.view_layer.objects.active = b
    bpy.ops.object.join()
    ob = bpy.context.object
    ob.name = name
    if lying:
        ob.rotation_euler = Euler((math.pi / 2, 0, yaw), 'XYZ')
        ob.location = (x, y, 0.045)
    else:
        ob.location = (x, y, 0.01)
    return ob

def can(name, yaw=0.0, x=0, y=0):
    body = shell(name, 'kaleng', lambda t: (0.033, t * 0.115), seg=8, rings=1)
    body.rotation_euler = Euler((math.pi / 2, 0, yaw), 'XYZ')
    body.location = (x, y, 0.033)
    return body

def cup(name, x=0, y=0, yaw=0.0):
    """Upright disposable cup with a rim ring."""
    body = shell(name, 'putih', lambda t: (0.032 + t * 0.018, t * 0.10), seg=8, rings=2)
    rim = shell(name + "_rim", 'merah', lambda t: (0.056, 0.095 + t * 0.012), seg=8, rings=1)
    bpy.ops.object.select_all(action='DESELECT')
    for o in (body, rim):
        o.select_set(True)
    bpy.context.view_layer.objects.active = body
    bpy.ops.object.join()
    ob = bpy.context.object
    ob.name = name
    ob.rotation_euler = Euler((0, 0, yaw), 'XYZ')
    ob.location = (x, y, 0.0)
    return ob

def wrapper(name, x=0, y=0, yaw=0.0, material='kuning'):
    """Crumpled snack wrapper: wavy 2x2 grid sheet."""
    rnd = random.Random(hash(name) & 0xffff)
    s = 0.085
    v, f = [], []
    for j in range(3):
        for i in range(3):
            v.append(((i - 1) * s, (j - 1) * s, rnd.uniform(0.0, 0.025)))
    for j in range(2):
        for i in range(2):
            a = j * 3 + i
            f.append((a, a + 1, a + 4, a + 3))
    ob = add_mesh(name, v, f, material)
    ob.rotation_euler = Euler((0, 0, yaw), 'XYZ')
    ob.location = (x, y, 0.012)
    return ob

def peel(name, x=0, y=0, yaw=0.0):
    """Banana peel: 3 drooping strips from a core."""
    objs = []
    core = shell(name + "_core", 'kuning', lambda t: (0.022 * (1 - t * 0.6), t * 0.04), seg=6, rings=1)
    objs.append(core)
    for k in range(3):
        ang = k * 2 * math.pi / 3 + 0.3
        strip = box(name + "_s%d" % k, 0.14, 0.05, 0.008, 'tanah')
        strip.rotation_euler = Euler((0, 0.55, ang), 'XYZ')
        strip.location = (math.cos(ang) * 0.055, math.sin(ang) * 0.055, 0.02)
        objs.append(strip)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = core
    bpy.ops.object.join()
    ob = bpy.context.object
    ob.name = name
    ob.rotation_euler = Euler((0, 0, yaw), 'XYZ')
    ob.location = (x, y, 0.006)
    return ob

def leaf(name, x=0, y=0, yaw=0.0, material='hijau_tua'):
    s = 0.06
    v = [(0, -s * 1.6, 0.006), (s * 0.7, 0, 0.014), (0, s, 0.006), (-s * 0.7, 0, 0.014)]
    f = [(0, 1, 2, 3)]
    ob = add_mesh(name, v, f, material)
    ob.rotation_euler = Euler((0, 0, yaw), 'XYZ')
    ob.location = (x, y, 0.003)
    return ob

# --- scatter ---
items = []
items.append(place(lump("kantong_plastik_1", 0.19, 'hitam', flatten=0.55, roughness=0.3, seed=11), -0.30, 0.22, yaw=0.4))
items.append(place(lump("kantong_plastik_2", 0.13, 'hijau_tua', flatten=0.5, roughness=0.28, seed=12), 0.34, -0.34, yaw=1.2))
items.append(place(lump("gumpalan_kertas", 0.09, 'putih', flatten=0.7, roughness=0.25, seed=13), 0.05, 0.44, yaw=0.7))
items.append(bottle("botol_plastik_1", 'hijau', yaw=0.6, x=-0.48, y=-0.16))
items.append(bottle("botol_plastik_2", 'biru', yaw=-0.75, x=0.30, y=0.02))
items.append(can("kaleng_1", yaw=0.2, x=0.52, y=0.28))
items.append(can("kaleng_2", yaw=-1.1, x=-0.16, y=-0.46))
items.append(cup("gelas_plastik", x=0.46, y=-0.14, yaw=0.5))
items.append(place(box("kardus_bekas", 0.34, 0.26, 0.02, 'kardus'), 0.02, -0.10, yaw=0.35, z=0.012))
items.append(place(box("papan_kardus", 0.22, 0.16, 0.015, 'kardus'), -0.18, -0.30, yaw=-0.6, z=0.01))
items.append(wrapper("bungkus_snack_1", x=0.30, y=0.40, yaw=0.8, material='kuning'))
items.append(wrapper("bungkus_snack_2", x=-0.50, y=0.10, yaw=-0.4, material='merah'))
items.append(peel("kulit_pisang", x=-0.08, y=0.62, yaw=0.3))
items.append(leaf("daun_kering_1", x=0.58, y=-0.10, yaw=0.9))
items.append(leaf("daun_kering_2", x=-0.42, y=-0.42, yaw=2.1, material='hijau'))
items.append(leaf("daun_kering_3", x=0.10, y=0.72, yaw=-1.2))

# --- join into one game-ready mesh at origin, base on Z=0 ---
bpy.ops.object.select_all(action='DESELECT')
for o in col.objects:
    o.select_set(True)
bpy.context.view_layer.objects.active = items[0]
bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
bpy.ops.object.join()
asset = bpy.context.object
asset.name = "sampah_berserakan"
# origin at bounds center, then drop so the lowest vertex sits on Z=0
bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY', center='BOUNDS')
asset.location = (0, 0, 0)
min_z = min(v.co.z for v in asset.data.vertices)
mean_x = sum(v.co.x for v in asset.data.vertices) / len(asset.data.vertices)
mean_y = sum(v.co.y for v in asset.data.vertices) / len(asset.data.vertices)
for v in asset.data.vertices:
    v.co.z -= min_z
    v.co.x -= mean_x
    v.co.y -= mean_y
asset.data.update()
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

print("POLYS", len(asset.data.polygons), "VERTS", len(asset.data.vertices))
print("DIMS", tuple(round(d, 3) for d in asset.dimensions))

# --- preview scene (not exported) ---
bpy.ops.mesh.primitive_plane_add(size=6, location=(0, 0, 0))
ground = bpy.context.object
ground.name = "preview_ground"
gm = bpy.data.materials.new("ground_mat")
gm.use_nodes = True
gm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.72, 0.72, 0.68, 1)
gm.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.95
ground.data.materials.append(gm)

bpy.ops.object.light_add(type='SUN', location=(2, -3, 4))
sun = bpy.context.object
sun.data.energy = 3.0
sun.rotation_euler = Euler((math.radians(50), 0, math.radians(35)), 'XYZ')
bpy.context.scene.world = bpy.context.scene.world or bpy.data.worlds.new("World")
bpy.context.scene.world.use_nodes = True
bpy.context.scene.world.node_tree.nodes["Background"].inputs[1].default_value = 0.9

bpy.ops.object.camera_add(location=(1.5, -1.9, 1.25))
cam = bpy.context.object
d = Vector((0, 0, 0.06)) - cam.location
cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
bpy.context.scene.camera = cam

sc = bpy.context.scene
sc.render.resolution_x = 960
sc.render.resolution_y = 720
sc.render.filepath = os.path.join(OUT, "sampah-berserakan.png")
engines = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
sc.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in engines else ('BLENDER_EEVEE' if 'BLENDER_EEVEE' in engines else 'CYCLES')
if sc.render.engine == 'CYCLES':
    sc.cycles.samples = 32
bpy.ops.render.render(write_still=True)

# --- export GLB (asset only) ---
bpy.ops.object.select_all(action='DESELECT')
asset.select_set(True)
bpy.context.view_layer.objects.active = asset
bpy.ops.export_scene.gltf(
    filepath=os.path.join(OUT, "sampah-berserakan.glb"),
    export_format='GLB', use_selection=True,
    export_apply=True, export_yup=True,
)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "sampah-berserakan.blend"))
print("DONE")
