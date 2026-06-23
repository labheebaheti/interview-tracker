const express = require("express");
const db = require("./db");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/topics", (req, res) => {
    db.query(
        "SELECT * FROM Topics",
        (err, results) => {
            if (err) {
                return res.send("Error");
            }
            res.json(results);
        }
    );
});

app.get("/problems", (req, res) => {
  const sql = `
    SELECT
      p.id,
      p.title,
      p.difficulty,
      p.status,
      t.name AS topic
    FROM Problems p
    JOIN Topics t
    ON p.topic_id = t.id
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Database error" });
    }

    res.json(results);
  });
});

app.post("/problems", (req, res) => {
  const { title, difficulty, status, topic } = req.body;

  const findTopicSql =
    "SELECT id FROM Topics WHERE name = ?";

  db.query(findTopicSql, [topic], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Topic already exists
    if (results.length > 0) {
      const topicId = results[0].id;

      const insertProblemSql =
        "INSERT INTO Problems(title, difficulty, status, topic_id) VALUES (?, ?, ?, ?)";

      db.query(
        insertProblemSql,
        [title, difficulty, status, topicId],
        (err) => {
          if (err) {
            return res.status(500).json({ error: err.message });
          }

          res.json({ message: "Problem added successfully" });
        }
      );
    }

    // Topic does not exist
    else {
      const insertTopicSql =
        "INSERT INTO Topics(name) VALUES(?)";

      db.query(insertTopicSql, [topic], (err, topicResult) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        const topicId = topicResult.insertId;

        const insertProblemSql =
          "INSERT INTO Problems(title, difficulty, status, topic_id) VALUES (?, ?, ?, ?)";

        db.query(
          insertProblemSql,
          [title, difficulty, status, topicId],
          (err) => {
            if (err) {
              return res.status(500).json({ error: err.message });
            }

            res.json({ message: "Problem added successfully" });
          }
        );
      });
    }
  });
});

app.delete("/problems/:id",(req,res)=>{
    const {id} = req.params;
    db.query("delete from problems where id = ? ",[id],(err,results)=>{
        if(err){
            return req.status(500).json({message:error.message});
        }
        return res.status(200).json({message:"Problem deleted successfully"});
    })
})

app.put("/problems/:id",(req,res)=>{
    const {id} = req.params;
    const {status} = req.body;

    db.query("update problem set status = ? wher id = ?",[status,id],(err,results)=>{
        if(err){
            return res.status(500).json({message:"Update failed"});
        }
        res.json({message:"Status updated"});
    })
});

app.listen(8000,()=>{
    console.log("Server is listening");
});