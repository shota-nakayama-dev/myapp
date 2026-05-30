const express = require('express');
const mysql = require('mysql2');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

let db;

function connectMySQL() {
  db = mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    charset: 'utf8mb4'
  });

db.connect((err) => {
  if (err) {
    console.log('MySQL Connection Error. Retry in 3 seconds...');
    console.log(err.code);
    setTimeout(connectMySQL, 3000);
    return;
  }

  console.log('MySQL Connected!');

  db.query(`
    CREATE TABLE IF NOT EXISTS todos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      text VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {

    if (err) {
      console.log('Table Create Error');
      console.log(err);
      return;
    }

    console.log('todos table ready!');
  });
});
}

connectMySQL();

app.get('/', (req, res) => {

  db.query(
    'SELECT * FROM todos ORDER BY id DESC',
    (err, results) => {

      if (err) {
        console.log(err);
        return res.send('DB Error');
      }

      const todoHtml = results.map((todo) => `
        <div class="todo-item">
          <span>${todo.text}</span>

          <form method="POST" action="/delete" style="display:inline;">
            <input type="hidden" name="id" value="${todo.id}">
            <button class="delete-btn">削除</button>
          </form>
        </div>
      `).join('');

      res.send(`
        <html>
        <head>
          <title>Shota ToDo App</title>

          <style>

            body {
              background: #111;
              color: white;
              font-family: Arial;
              display: flex;
              justify-content: center;
              margin-top: 50px;
            }

            .container {
              width: 500px;
            }

            h1 {
              color: #00ff99;
              text-align: center;
            }

            form {
              display: flex;
              gap: 10px;
            }

            input {
              flex: 1;
              padding: 10px;
              font-size: 16px;
            }

            button {
              padding: 10px;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .add-btn {
              background: orange;
            }

            .todo-item {
              background: #222;
              margin-top: 10px;
              padding: 15px;
              display: flex;
              justify-content: space-between;
            }

            .delete-btn {
              background: red;
              color: white;
            }

          </style>

        </head>

        <body>

          <div class="container">

            <h1>Shota ToDo App</h1>

            <form method="POST" action="/add">

              <input
                type="text"
                name="todo"
                placeholder="やることを入力"
                required
              >

              <button class="add-btn">追加</button>

            </form>

            ${todoHtml}

          </div>

        </body>

        </html>
      `);
    }
  );
});

app.post('/add', (req, res) => {

  const todo = req.body.todo;

  db.query(
    'INSERT INTO todos (text) VALUES (?)',
    [todo],
    (err) => {

      if (err) {
        console.log(err);
      }

      res.redirect('/');
    }
  );
});

app.post('/delete', (req, res) => {

  const id = req.body.id;

  db.query(
    'DELETE FROM todos WHERE id = ?',
    [id],
    (err) => {

      if (err) {
        console.log(err);
      }

      res.redirect('/');
    }
  );
});

app.listen(PORT, '0.0.0.0', () => {

  console.log(`MySQL ToDo App Running on port ${PORT}`);

});
