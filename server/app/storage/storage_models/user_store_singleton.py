from app.storage.storage_models.user_store_map import UserStore

user_store_singleton = UserStore()

print("ELISA user_store_singleton", user_store_singleton.list_users())