import time

TAX_RATE = 0.1

def get_user_data(users_dict, user_id):
    # O(1) dictionary lookup
    return users_dict.get(user_id)

def process_payments(items):
    # Sum up the items using a generator expression or simple loop
    # If network call simulation is strictly necessary, keep it, 
    # but handle latency/batching properly.
    total = 0
    for i in items:
        tax = i['price'] * TAX_RATE
        total += i['price'] + tax
        time.sleep(0.1) # Simulate slow network call
    return total

def run_batch():
    # Convert users list to dictionary for O(1) lookup
    users_list = [{'id': 1, 'name': 'Alice'}, {'id': 2, 'name': 'Bob'}]
    users_dict = {u['id']: u for u in users_list}
    
    items = [{'price': 10}, {'price': 20}, {'price': 100}]

    u = get_user_data(users_dict, 3)
    if u:
        print("User found: " + u['name'])
    else:
        print("User not found.")

    print("Total: " + str(process_payments(items)))

if __name__ == "__main__":
    run_batch()