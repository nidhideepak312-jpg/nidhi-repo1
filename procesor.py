import json

def process_user_data(raw_data):
    """Filters active users and formats their names."""
    try:
        data = json.loads(raw_data)
        active_users = [
            {"id": user["id"], "name": user["name"].strip().title()}
            for user in data if user.get("active")
        ]
        return active_users
    except (ValueError, KeyError) as e:
        return f"Error processing data: {e}"

# Example Usage
raw_json = '[{"id": 1, "name": "alice smith", "active": true}, {"id": 2, "name": "bob", "active": false}]'
print(process_user_data(raw_json))