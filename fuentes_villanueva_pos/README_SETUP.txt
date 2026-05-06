MODERN POS SYSTEM - MYSQL VERSION SETUP GUIDE

1. Extract this folder to:
   C:\xampp\htdocs\modern_pos_mysql

2. Open XAMPP Control Panel.
   Start Apache and MySQL.

3. Open phpMyAdmin:
   http://localhost/phpmyadmin

4. Click Import.
   Select this file:
   modern_pos_db.sql

5. Click Go.
   This will create the database named modern_pos_db and add sample products.

6. Open the POS system:
   http://localhost/modern_pos_mysql/

7. Test product loading:
   http://localhost/modern_pos_mysql/fetch_products.php

If products appear as JSON, the database is working.

Default database settings in db.php:
Host: localhost
Database: modern_pos_db
Username: root
Password: empty

If your MySQL password is not empty, edit db.php and update the password value.
