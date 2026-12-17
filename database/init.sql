CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
    quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, price, quantity)
VALUES
    ('Laptop', 55000.00, 10),
    ('Wireless Mouse', 750.00, 50),
    ('Keyboard', 1200.00, 30)
ON CONFLICT DO NOTHING;
