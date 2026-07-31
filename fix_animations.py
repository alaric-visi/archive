import glob
import re

for filepath in glob.glob('src/components/*Animation.tsx'):
    with open(filepath, 'r') as f:
        content = f.read()
    
    # replace canvas.addEventListener with container.addEventListener
    content = content.replace("canvas.addEventListener", "container.addEventListener")
    content = content.replace("canvas.removeEventListener", "container.removeEventListener")
    
    # replace canvas.setPointerCapture with container.setPointerCapture
    content = content.replace("canvas.setPointerCapture", "container.setPointerCapture")
    
    # Add setViewOffset to updateSize
    update_size_re = r'(if\s*\(camera\)\s*\{\s*camera\.aspect\s*=\s*w\s*/\s*h;\s*camera\.fov\s*=[^;]+;)(?!\s*if\s*\()\s*(camera\.updateProjectionMatrix\(\);\s*\})'
    
    def repl(m):
        return m.group(1) + '\n        if (w >= 768) {\n          camera.setViewOffset(w, h, -w * 0.15, 0, w, h);\n        } else {\n          camera.clearViewOffset();\n        }\n        ' + m.group(2)
        
    content = re.sub(update_size_re, repl, content)
    
    # Dragon scale fix
    if 'DragonAnimation.tsx' in filepath:
        content = content.replace('g.scale.setScalar(0.31);', 'g.scale.setScalar(0.45);')

    # Replace the return block
    new_return = """  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0">
      <canvas 
        ref={canvasRef} 
        className="w-full h-full pointer-events-none block" 
      />
      <div className="absolute top-0 right-0 w-full md:w-[70%] h-full z-20 cursor-grab active:cursor-grabbing pointer-events-auto" style={{ touchAction: 'none' }} />
    </div>
  );"""
    
    content = re.sub(r'return \(\s*<div ref=\{containerRef\}.*?\);\s*};\s*$', new_return + "\n};\n", content, flags=re.DOTALL)
    
    with open(filepath, 'w') as f:
        f.write(content)

print("done")
