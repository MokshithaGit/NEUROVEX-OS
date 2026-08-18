"""
NEUROVEX™ OS — Main Application Runner
Starts the backend RESTful API and static web server.
"""

import os
import sys

# Ensure backend directory is in python path
backend_dir = os.path.join(os.path.dirname(__file__), "backend")
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from database import init_db
from sample_data import seed_sample_data
from app import app

def main():
    print("=" * 75)
    print("  [NEUROVEX™ OS] AUTONOMOUS NEURAL INTRALOGISTICS & SPATIAL DIGITAL TWIN")
    print("=" * 75)
    print("  Initializing SQLite database and seeding realistic operational data...")
    seed_sample_data()
    print("\n  [OK] Neural Database & Decision Engine online.")
    print("  [OK] 2D/3D Spatial Warehouse Floor layout ready.")
    print("  [OK] REST API & Real-Time Event Stream active.")
    print("\n  >>> Open your browser at: http://localhost:5000")
    print("=" * 75)
    
    app.run(host="0.0.0.0", port=5000, debug=False)

if __name__ == "__main__":
    main()
