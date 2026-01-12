import mysql.connector

def get_db():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="Godwin36$",
        database="phone_shop"
    )
