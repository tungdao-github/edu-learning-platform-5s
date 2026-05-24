import os, shutil, subprocess
root = r'c:\Users\TUNG\edu-learning-platform-5s'
path = os.path.join(root, 'tempAutoQueryInspect')
shutil.rmtree(path, ignore_errors=True)
os.makedirs(path, exist_ok=True)
subprocess.check_call(['dotnet', 'new', 'console', '--no-restore', '-n', 'tempAutoQueryInspect'], cwd=path)
subprocess.check_call(['dotnet', 'add', 'package', 'ServiceStack', '--version', '10.0.6'], cwd=os.path.join(path, 'tempAutoQueryInspect'))
print('setupdone')
