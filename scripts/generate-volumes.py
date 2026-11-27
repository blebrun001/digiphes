"""Generate the hero's signed-distance volumes from its normalized GLB models.

Run from the project root. See README.md for the isolated Python dependencies.
"""
import numpy as np, trimesh, scipy.ndimage as nd
from pathlib import Path
import sys
resolution=64
extent=3.0
pitch=extent/resolution
for name in (sys.argv[1:] or ['pollen', 'mao', 'crane', 'slide']):
    scene=trimesh.load(f'assets/models/{name}.glb',force='scene')
    mesh=scene.to_geometry()
    bounds=mesh.bounds
    mesh.apply_translation(-bounds.mean(axis=0))
    mesh.apply_scale(2.28 / (bounds[1]-bounds[0]).max())
    print(name,len(mesh.faces), 'voxelizing',flush=True)
    voxel=mesh.voxelized(pitch=pitch)
    points=voxel.points
    xyz=np.rint((points/extent+0.5)*resolution).astype(int)
    xyz=np.clip(xyz,1,resolution-2)
    grid=np.zeros((resolution,resolution,resolution), dtype=bool)
    grid[xyz[:,2],xyz[:,1],xyz[:,0]]=True
    grid=nd.binary_closing(grid,iterations=2)
    grid=nd.binary_fill_holes(grid)
    field=(nd.distance_transform_edt(grid)-nd.distance_transform_edt(~grid)).astype('<f4')
    Path(f'assets/models/volumes/{name}.bin').write_bytes(field.tobytes())
    print('occupied',grid.sum(),'range',field.min(),field.max(),flush=True)
