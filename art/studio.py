"""Studio hero. Run from project root with WIDTH=1500 SAMPLES=22 blender -b --python art/studio.py."""
import bpy as b, math,os,json,random
from mathutils import Vector,Quaternion
from math import pi,cos,sin
from bpy_extras.object_utils import world_to_camera_view
b.ops.wm.read_factory_settings(use_empty=True)
C=b.context; S=C.scene; random.seed(41)
S.render.engine='CYCLES'
S.cycles.samples=int(os.getenv('SAMPLES','4'))
S.cycles.use_denoising=False
S.cycles.max_bounces=5
S.cycles.diffuse_bounces=3
S.cycles.glossy_bounces=3
S.cycles.sample_clamp_indirect=3
S.render.film_transparent=True
S.render.resolution_x=int(os.getenv('WIDTH','850'));S.render.resolution_y=round(S.render.resolution_x*.78)
S.render.resolution_percentage=100
S.render.image_settings.color_mode='RGBA'
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast'
S.world=b.data.worlds.new('Room');S.world.use_nodes=True
bg=S.world.node_tree.nodes['Background'];bg.inputs[0].default_value=(.88,.91,1.0,1);bg.inputs[1].default_value=.72
def mat(name,h,rough=.4,metal=0,em=0):
 m=b.data.materials.new(name);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF')
 col=[(int(h[j:j+2],16)/255)**2.2 for j in (0,2,4)]+[1]
 p.inputs['Base Color'].default_value=col
 p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 p.inputs['Emission Color'].default_value=col;p.inputs['Emission Strength'].default_value=em
 return m
ivory=mat('porcelain','efdcb9');pale=mat('oat','ffefd3');shell=mat('shell','dacaaa');slot=mat('deep','241c1b');rim=mat('graphite','403936')
key=mat('key','665f57');clay=mat('ceramic','cc5929',.32);red=mat('tangerine','ff5413',.28);amber=mat('sun','ff892e');silver=mat('nickel','ad9f8f',.25,.75)
green=mat('LED','b1fa6e',.24,0,2.4);light=mat('pilot','ff831a',.2,0,2)
screen=mat('smoke glass','171b21',.27,.14);cord=mat('cable','332722');groove=mat('inner','70563b')
def finish(o,m,bev=0,segments=4):
 if m:o.data.materials.append(m)
 if bev:
  mod=o.modifiers.new('Roundovers','BEVEL');mod.width=bev;mod.segments=segments;mod.harden_normals=True
  o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o
def box(loc,dim,m,r=.02,rot=(0,0,0),seg=4):
 b.ops.mesh.primitive_cube_add(size=1,location=loc);o=C.object;o.dimensions=dim;b.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler=rot
 return finish(o,m,r,seg)
def cyl(loc,r,d,m,be=.01,rot=(0,0,0),vertices=48,r2=None):
 b.ops.mesh.primitive_cone_add(vertices=vertices,radius1=r,radius2=r if r2==None else r2,depth=d,location=loc,rotation=rot)
 return finish(C.object,m,be)
def path(pts,r,m,smooth=True):
 cu=b.data.curves.new('spline','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=4;cu.resolution_u=16
 sp=cu.splines.new('BEZIER' if smooth else 'POLY')
 if smooth:
  sp.bezier_points.add(len(pts)-1)
  for p,pos in zip(sp.bezier_points,pts):p.co=pos;p.handle_left_type=p.handle_right_type='AUTO'
 else:
  sp.points.add(len(pts)-1)
  for p,pos in zip(sp.points,pts):p.co=(*pos,1)
 ob=b.data.objects.new('lead',cu);C.collection.objects.link(ob);ob.data.materials.append(m);return ob
def plate(x,y,z,w,h,r,d,m):
 verts=[]
 for cx,cz,a in [(1,1,0),(-1,1,pi/2),(-1,-1,pi),(1,-1,3*pi/2)]:
  for j in range(13):
   ang=a+j*pi/24
   verts.append((x+cx*(w/2-r)+r*cos(ang),y,z+cz*(h/2-r)+r*sin(ang)))
 n=len(verts);verts+=[(i,j+d,k) for i,j,k in verts]
 faces=[list(range(n)),list(range(n,2*n))[::-1]]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
 mesh=b.data.meshes.new('frame');mesh.from_pydata(verts,[],faces)
 ob=b.data.objects.new('bezel',mesh);C.collection.objects.link(ob)
 return finish(ob,m,min(d*.4,.04))
def group():
 return set(S.objects)
def move(start,xyz,angle=0):
 e=b.data.objects.new('pivot',None);C.collection.objects.link(e)
 for o in set(S.objects)-start-{e}:
  if not o.parent:o.parent=e
 e.location=xyz;e.rotation_euler.z=angle;return e
def text(txt,loc,size,m):
 b.ops.object.text_add(location=loc,rotation=(pi/2,0,0))
 ob=C.object;ob.data.body=txt;ob.data.size=size;ob.data.extrude=.002;ob.data.materials.append(m)
front=(pi/2,0,0)
# Compact workstation
box((0,.12,.145),(2.62,2.15,.29),rim,.085)
box((0,.07,.26),(2.79,2.16,.25),shell,.065)
box((0,.18,1.86),(3.05,2.18,3.12),shell,.21,seg=9)
box((0,-.746,1.86),(3.107,.28,3.156),groove,.123,seg=6)
box((0,-.9,1.86),(3.14,.405,3.19),ivory,.175,seg=8)
plate(0,-1.137,2.12,2.758,2.195,.275,.16,shell)
plate(0,-1.167,2.12,2.616,2.057,.245,.115,rim)
plate(0,-1.198,2.12,2.516,1.961,.22,.105,screen)
plate(.61,-1.125,.71,1.4,.095,.045,.06,slot)
box((.62,-1.151,.714),(1.17,.01,.019),rim,.004)
plate(-1.07,-1.132,.70,.27,.24,.055,.055,red)
text('V',(-1.142,-1.145,.635),.178,pale)
text('Studio',(-.85,-1.118,.645),.147,rim)
cyl((1.226,-1.124,.51),.033,.04,green,.006,front)
for n in range(14):
 x=-1.15+n*.177
 box((x,.72,3.415),(.085,.65,.022),groove,.01)
for n in range(12):
 y=-.47+n*.121
 box((1.525,y,.91),(.022,.064,.66),rim,.011)
for n in range(5):
 box((1.526,.71,2.61+n*.091),(.02,.50,.045),groove,.008)
# Coiled keyboard cable and sculpted keys
path([(-1.39,-.41,.37),(-1.88,-.84,.08),(-1.83,-1.27,.07),(-1.39,-1.44,.07),(-1.19,-1.81,.1)],.041,key)
start=group()
box((0,0,.121),(2.96,1.012,.21),shell,.061)
box((0,0,.208),(2.925,.992,.13),ivory,.05)
box((0,0,.271),(2.79,.866,.036),rim,.015)
for j,row in enumerate([[1]*12+[1.65],[1.4]+[1]*11+[1.25],[1.75]+[1]*10+[1.9],[1.3,1.35,7,1.35,1.35,1.3]]):
 x=-1.38
 for k,unit in enumerate(row):
  w=unit*2.76/13.65
  color=pale
  if k==0 or k==len(row)-1 or (j==3 and k!=2):color=key
  if (j==0 and not k) or (j==2 and k==len(row)-1):color=red
  box((x+w/2,.315-j*.21,.33),(w-.02,.19,.125),color,.032)
  x+=w
move(start,(-.22,-2.53,0),-.044)
start=group()
box((0,0,.158),(.527,.717,.31),shell,.144,seg=10)
box((0,-.048,.225),(.523,.63,.188),ivory,.089,seg=8)
box((0,.14,.316),(.016,.29,.011),groove,.004)
move(start,(1.74,-2.17,0),-.18)
path([(1.79,-1.93,.16),(1.76,-1.2,.07),(2.18,-.92,.058),(2.12,-.52,.058),(1.4,-.4,.09)],.027,key)
# FM radio
start=group()
for x in [-.58,.58]:box((x,0,.075),(.24,.51,.14),rim,.047)
box((0,0,.705),(1.61,.68,1.25),red,.123,seg=8)
box((0,-.319,.72),(1.533,.093,1.12),red,.045)
plate(-.245,-.389,1.078,.887,.232,.034,.043,slot)
for i in range(27):
 x=-.65+i*.031
 box((x,-.412,1.077),(.008,.01,.096 if i%4==0 else .049),pale,.002)
box((-.1,-.42,1.08),(.025,.016,.17),red,.004)
for j in range(10):
 for i in range(15):
  x=-.637+.056*i
  cyl((x,-.374,.316+j*.059),.019,.024,slot,.003,front,12)
for z,r in [(.972,.198),(.484,.139)]:
 cyl((.474,-.374,z),r+.037,.073,slot,.012,front)
 cyl((.474,-.44,z),r,.111,pale,.018,front)
 box((.46,-.499,z+r/2),(.017,.009,r*.7),rim,.002,(0,-.24,0))
for x in (-.52,-.31,-.10,.11):box((x,-.04,1.338),(.145,.29,.083),pale,.016)
cyl((.55,.04,1.36),.084,.102,rim)
path([(.55,.04,1.39),(1.012,.06,2.72)],.019,silver)
cyl((1.015,.06,2.71),.036,.107,rim,.009,(0,.33,0))
move(start,(2.932,-.26,.0),.12)
# Striped pot and sculpted leaves
start=group()
cyl((0,0,.40),.441,.768,clay,.047,r2=.584)
cyl((0,0,.802),.59,.122,clay,.038);cyl((0,0,.866),.526,.03,slot)
for i in range(44):
 a=2*pi*i/44;path([(.45*cos(a),.45*sin(a),.1),(.574*cos(a),.574*sin(a),.736)],.013,clay,False)
greens=[mat('leaf',x,.34) for x in ('437e43','629b42','23643c','39784b','899e3d')]
for i in range(15):
 a=i*2.397
 u=Vector((cos(a),sin(a),0));v=Vector((-sin(a),cos(a),0));up=Vector((0,0,1))
 z=1.02+.081*i
 reach=(1-i/18)*.81+.19
 stem=u*.03+up*.85
 verts=[];faces=[]
 for k in range(17):
  t=k/16
  w=.255*(sin(pi*t)**.73)*(1.1-.018*i)
  p=stem+u*(reach*(t*.4+t*t*.6))+up*((z-.56)*t+.45*sin(t*pi*.94))
  for j in (-1,0,1):
   verts.append(p+v*w*j+up*abs(j)*w*.31-u*abs(j)*w*.23)
  if k:
   for j in (0,1):
    n=3*(k-1)+j;faces.append((n,n+1,n+4,n+3))
 mesh=b.data.meshes.new('Foliage');mesh.from_pydata(verts,[],faces)
 o=b.data.objects.new('palms',mesh);C.collection.objects.link(o);o.data.materials.append(greens[(i*7)%5])
 mod=o.modifiers.new('silhouette','SUBSURF');mod.levels=1;mod.render_levels=2
 mod=o.modifiers.new('thickness','SOLIDIFY');mod.thickness=.018
move(start,(-2.58,-.50,0))
# Tiny pinned label on the side
box((1.534,.29,1.89),(.021,.6,.326),pale,.01,(-.11,0,0))
for i in range(15):
 box((1.548,.064+i*.031,1.9-.0034*i),(.009,.009+(i%3)*.004,.173-(i%4)*.014),rim,.002,(-.11,0,0))
# Ground
plane=box((0,0,-.15),(200,200,.3),mat('floor','f9efe1'),0)
plane.is_shadow_catcher=True
def area(pos,power,size,color):
 b.ops.object.light_add(type='AREA',location=pos)
 o=C.object;o.rotation_euler=(-Vector(pos)+Vector((0,0,.65))).to_track_quat('-Z','Y').to_euler()
 o.data.energy=power;o.data.color=color;o.data.shape='DISK';o.data.size=size
area((-4,-4,8),855,4.5,(1,.89,.74))
area((3.5,4,6.5),630,3.5,(1,.86,.66))
area((1,-6,3.7),165,5,(.95,.95,1))
target=Vector((.48,-.53,1.43))
b.ops.object.camera_add(location=target+Vector((5.8,-13.5,6.35)))
cam=C.object;S.camera=cam;cam.rotation_euler=(target-Vector(cam.location)).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO';cam.data.ortho_scale=8.57
C.view_layer.update()
def proj(pt):
 p=world_to_camera_view(S,cam,Vector(pt))
 return [round(p.x*1000,2), round((1-p.y)*780,2)]
print('COORDS', [proj(p) for p in [(0,-1.21,2.12),(1,-1.21,2.12),(0,-1.21,1.12),(3,-.6,.71),(-2.34,-.45,1.5)]])
if os.environ.get('DESK_MESH'):
 import runpy
 runpy.run_path(os.path.abspath('art/export_desk.py'))
else:
 S.render.filepath=os.path.abspath(os.environ.get('OUT','studio')+'.png')
 b.ops.render.render(write_still=True)
