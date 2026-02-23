import os
import sys

def main():
    # Define the pods
    pods = ['architect', 'builder', 'security', 'researcher', 'ops']
    base_dir = 'squads'
    
    # Check for optional create flag
    create_mode = '--create' in sys.argv
    
    print(f"--- Pod Health Check (Mode: {'Auto-Create' if create_mode else 'Check Only'}) ---")

    for pod in pods:
        path = os.path.join(base_dir, pod)
        
        # Check if directory exists
        if os.path.exists(path) and os.path.isdir(path):
            print(f"✅ {pod.capitalize()} Ready")
        else:
            if create_mode:
                try:
                    os.makedirs(path, exist_ok=True)
                    print(f"✅ {pod.capitalize()} Created")
                except OSError as e:
                    print(f"❌ {pod.capitalize()} Failed to create: {e}")
            else:
                print(f"❌ {pod.capitalize()} Missing")

if __name__ == "__main__":
    main()
