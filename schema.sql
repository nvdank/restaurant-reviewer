-- Table for authorized family members
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for restaurant reviews
CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    restaurant_name VARCHAR(100) NOT NULL,
    reviewer_id INT REFERENCES users(id),
    quality INT CHECK (quality BETWEEN 1 AND 5),
    quantity INT CHECK (quantity BETWEEN 1 AND 5),
    value INT CHECK (value BETWEEN 1 AND 5),
    atmosphere INT CHECK (atmosphere BETWEEN 1 AND 5),
    wow_factor INT CHECK (wow_factor BETWEEN 1 AND 5),
    comments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);