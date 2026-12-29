"""Extract the supplied turtle silhouette into model contours, without changing the source image."""
from pathlib import Path
import cv2,json
source=Path(__file__).resolve().parents[1]/'public/campaign/turtle-reference.png'
im=cv2.imread(str(source),cv2.IMREAD_UNCHANGED)
mask=(im[:,:,3]>180).astype('uint8')*255
contours,hierarchy=cv2.findContours(mask,cv2.RETR_TREE,cv2.CHAIN_APPROX_SIMPLE)
scale=1.55/1502

def points(c):
    return [[round((float(x)-892)*scale,6),round((441-float(y))*scale,6)] for [[x,y]] in cv2.approxPolyDP(c,1.3,True)]
outer=[i for i,c in enumerate(contours) if hierarchy[0,i,3]==-1 and cv2.contourArea(c)>2000]
islands=[i for i,c in enumerate(contours) if hierarchy[0,i,3] in outer and cv2.contourArea(c)>4000]
data={'cuts':[points(contours[i]) for i in outer], 'islands':[points(contours[i]) for i in islands]}
Path('src/turtle-contours.ts').write_text('// Traced from the alpha silhouette of user-supplied IMG_8676.PNG.\nexport const turtleContours = '+json.dumps(data,separators=(',',':'))+';\n')
print('Traced',len(outer),'cutouts and',len(islands),'interior metal sections.')

def svg_path(points):
    def mid(a,b): return [(a[0]+b[0])/2,(a[1]+b[1])/2]
    a=mid(points[-1],points[0]);p=f'M{a[0]},{a[1]}'
    for i,c in enumerate(points):
        e=mid(c,points[(i+1)%len(points)])
        p+=f'C{c[0]},{c[1]} {c[0]},{c[1]} {e[0]},{e[1]}'
    return p+'Z'
shape='M1,0A1,1 0 1 0 -1,0A1,1 0 1 0 1,0Z'+''.join(svg_path(c) for c in data['cuts']+data['islands'])
Path('public/campaign/turtle-coin-fallback.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1.03 -1.03 2.06 2.06"><g transform="scale(1,-1)"><path fill="#969da5" fill-rule="evenodd" d="'+shape+'"/></g></svg>')
