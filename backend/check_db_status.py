
import sys
import socket
from urllib.parse import urlparse
from app.core.config import settings
from sqlalchemy import create_engine, text

def check_port(host, port):
    print(f"Checking {host}:{port}...")
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(2)
        result = sock.connect_ex((host, int(port)))
        if result == 0:
            print(f"Port {port} is OPEN on {host}.")
            return True
        else:
            print(f"Port {port} is CLOSED on {host} (Error code: {result}).")
            return False
    except Exception as e:
        print(f"Error checking port: {e}")
        return False

def check_db_connection():
    print("--- Database Diagnostics ---")
    try:
        print(f"Loaded DATABASE_URL (Async): {settings.DATABASE_URL.split('@')[-1]}") # Only show host part
    except:
        print("Could not mask URL safely")

    # Parse URL
    try:
        # Handle the async driver prefix for parsing purposes
        url_str = settings.DATABASE_URL
        if "mysql+aiomysql://" in url_str:
            url_str = url_str.replace("mysql+aiomysql://", "mysql://")
        
        parsed = urlparse(url_str)
        host = parsed.hostname
        port = parsed.port or 3306
        
        if not host:
            print("Error: Could not extract hostname from DATABASE_URL")
            return

        if not check_port(host, port):
            print("\nCRITICAL FAILURE: Cannot reach database port.")
            print("POSSIBLE CAUSES:")
            print("1. MySQL Server is NOT running.")
            print("2. MySQL is running on a different port.")
            print("3. Firewall is blocking the connection.")
            return

        print("\nPort is reachable. Attempting authentication...")
        
        try:
            connect_url = settings.SYNC_DATABASE_URL
            # print(f"Testing sync connection...")
            
            engine = create_engine(connect_url)
            with engine.connect() as connection:
                result = connection.execute(text("SELECT 1"))
                print(f"SUCCESS: Connected to database! Query result: {result.scalar()}")
        except Exception as e:
            print(f"\nAUTHENTICATION FAILURE: {e}")
            print("POSSIBLE CAUSES:")
            print("1. Incorrect username or password in .env")
            print("2. Database name does not exist")
            print("3. User does not have privileges")

    except Exception as e:
        print(f"Error parsing URL or running check: {e}")

if __name__ == "__main__":
    check_db_connection()
