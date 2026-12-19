import numpy as n, scipy.signal as s, subprocess
n.random.seed(33)
R=32000
for i,(f,d,h,l) in enumerate([
(36,2.9,.25,7),(57,2,.42,5),(83,1.6,.4,4),(47,2.6,.32,10),(108,1.4,.36,4),(169,1.25,1,6),(66,2.1,.48,8),(42,3,.58,14),
(51,.6,.24,1),(179,.49,1,1),(84,.81,.22,1),(121,.71,.24,1),(160,.57,.28,1),(240,.28,1,1),(60,1,.13,1),(206,.66,.86,2),
(274,.32,.32,1),(370,.24,.34,1),(188,.56,.25,1),(224,.45,.29,1),(96,.62,.32,1),(148,.51,.43,1),(115,.81,.21,1),(312,.69,.15,1),
(64,2,.1,1),(88,1.9,.1,1),(110,1.75,.12,1),(147,1.6,.1,1),(52,2,.21,2),(183,.84,1,3),(213,.45,.98,4),(75,2.2,.32,5),
(44,2,.04,1),(55,.5,.09,1),(65,.33,.33,1),(190,.41,1,1),(99,.66,.08,1),(142,.52,.11,1),(220,.33,.2,1),(38,2.7,.07,2)]):
 t=n.arange(int(d*R))/R
 x=n.zeros(len(t)+4000)
 for j in range(l):
  p=f*n.random.uniform(.93,1.07) if j else f
  a=t+(.054 if i>=32 else .012)*(1-n.exp(-t/.017))
  y=sum(n.sin(6.283*p*m*a)*v*n.exp(-t*k/d) for m,v,k in [(1,1,5),(1.5 if 24<=i<28 else 1.59,.48,7),(2.14,.33,11),(2.67,.2,14),(4.1,.09,31)])
  z=n.random.randn(len(t))
  y+=h*s.sosfilt(s.butter(2, min(.9,p/420),output='sos'),z)*3*n.exp(-t*28)+h*z*n.exp(-t*(6/d if h>.8 else 98))*.52
  o=int(n.random.rand()**2*2700) if j else 0
  x[o:o+len(t)]+=y*(1-n.exp(-t*1800))
 x=n.tanh(x/l**.5*.84)
 u=n.arange(int(R*(2.7 if i<8 else .85)))/R
 out=[]
 for _ in range(2):
  ir=s.lfilter([.3],[1,-.7],n.random.randn(len(u)))*n.exp(-7*u/u[-1])*(u>.023)
  ir*= (.71 if i<8 else .22)/n.linalg.norm(ir)
  ir[0]=1
  out.append(s.fftconvolve(x,ir))
 b=n.array(out).T
 subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(R),'-ac','2','-i','-','-b:a','160k',f'{i}.mp3'],input=(b*.91/abs(b).max()).astype('f').tobytes())
