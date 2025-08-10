const { poolPromise, sql } = require('../config/db');

exports.getTransactions = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('userId', sql.Int, req.user.userId)
      .query('SELECT * FROM Transactions WHERE userId = @userId ORDER BY date DESC');

    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addTransaction = async (req, res) => {
  const { description, amount, date, type } = req.body; // type = income or expense
  try {
    const pool = await poolPromise;
    await pool.request()
      .input('userId', sql.Int, req.user.userId)
      .input('description', sql.VarChar, description)
      .input('amount', sql.Decimal(18, 2), amount)
      .input('date', sql.Date, date)
      .input('type', sql.VarChar, type)
      .query(`INSERT INTO Transactions (userId, description, amount, date, type) 
              VALUES (@userId, @description, @amount, @date, @type)`);

    res.status(201).json({ message: 'Transaction added' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteTransaction = async (req, res) => {
  const id = req.params.id;
  try {
    const pool = await poolPromise;
    await pool.request()
      .input('id', sql.Int, id)
      .input('userId', sql.Int, req.user.userId)
      .query('DELETE FROM Transactions WHERE id = @id AND userId = @userId');

    res.json({ message: 'Transaction deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

