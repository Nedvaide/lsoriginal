CREATE TABLE whitelists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending',
  answers JSON NULL,              -- ou TEXT si tu préfères
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_whitelists_user FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);
