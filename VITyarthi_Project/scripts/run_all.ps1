# Run backend and frontend (static) in separate consoles

# Backend
Start-Process -NoNewWindow -FilePath powershell -ArgumentList '-NoExit', '-Command', 'cd "c:\Users\sango\Videos\BioTechnology\health_symptoms_checker_website\backend"; python main.py'

# Frontend (static preview)
Start-Process -NoNewWindow -FilePath powershell -ArgumentList '-NoExit', '-Command', 'cd "c:\Users\sango\Videos\BioTechnology\health_symptoms_checker_website\frontend"; python -m http.server 3006 -d dist'
