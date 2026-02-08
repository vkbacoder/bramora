
import requests
import json

BASE_URL = "http://127.0.0.1:8000/api/v1/products"

def test_create_product():
    print(f"Creating product at {BASE_URL}...")
    product_data = {
        "name": "Test Product",
        "price": 99.99,
        "description": "A test product",
        "image_url": "/images/products/1.png",
        "category": "Test"
    }
    
    try:
        response = requests.post(BASE_URL + "/", json=product_data)
        if response.status_code == 201:
            print("SUCCESS: Product created.")
            print(json.dumps(response.json(), indent=2))
        else:
            print(f"FAILURE: {response.status_code}")
            print(response.text)
            
    except Exception as e:
        print(f"Error: {e}")

def test_get_products():
    print(f"\nFetching products from {BASE_URL}...")
    try:
        response = requests.get(BASE_URL + "/")
        if response.status_code == 200:
            print("SUCCESS: Products fetched.")
            products = response.json()
            print(f"Found {len(products)} products.")
            if products:
                print(json.dumps(products[0], indent=2))
        else:
            print(f"FAILURE: {response.status_code}")
            print(response.text)
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_create_product()
    test_get_products()
