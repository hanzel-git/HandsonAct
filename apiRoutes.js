const express = require('express');
const router = express.Router();
const data = require('../models/transactionModel');

// GET Routes for /transactions with optional filtering
router.get('/transactions', (req, res) => {
    const { description, amount, type, date } = req.query;

    let filteredTransactions = data
        .filter(
            (transaction) =>
                !description || transaction.description.toLowerCase().includes(description.toLowerCase())
        )
        .filter(
            (transaction) =>
                !amount || transaction.amount <= parseFloat(amount)
        )
        .filter(
            (transaction) =>
                !type || transaction.type.toLowerCase() === type.toLowerCase()
        )
        .filter(
            (transaction) =>
                !date || transaction.date === date
        );

    return filteredTransactions.length === 0
        ? res.status(404).json({
              status: 404,
              message: 'No transactions found matching the criteria',
          })
        : res.status(200).json({
              status: 200,
              message: 'Retrieved transactions successfully',
              data: filteredTransactions,
          });
});


// 2. POST (Create)
 router.post('/transactions', (req, res) => {
    const { description, amount, type, date } = req.body || {};

    // Validation: Check if required fields are missing
    if (!description || !amount || !type || !date) {
        return res.status(400).json({
            status: 400,
            message: 'Bad Request: Description, Amount, Type, and Date are required'
        });
    }

    const newTransaction = { 
        id: data.length + 1, 
        description, 
        amount, 
        type, 
        date 
    };

    data.push(newTransaction);

    res.status(201).json({
        status: 201,
        message: 'Transaction created successfully',
        data: newTransaction
    });
});

// PUT Routes for /transactions/:id
router.put('/transactions/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { description, amount, type, date } = req.body;
    const index = transactions.findIndex(t => t.id === id);
    
    if (index === -1) {
        return res.status(404).json({
            status: 404,
            message: `Transaction with ID ${id} not found`,
        });
    }

    transactions[index] = { id, description, amount, type, date };

    res.status(200).json({
        status: 200,
        message: 'Transaction updated successfully',
        data: transactions[index],
    });
});

// DELETE Routes for /transactions/:id
router.delete('/transactions/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = transactions.findIndex((d) => d.id === id);

    if (index === -1) {
        return res.status(404).json({
            status: 404,
            message: `Transaction with ID ${id} not found`,
        });
    }

    transactions.splice(index, 1);
    res.status(203).json({
        status: 203,
        message: 'Transaction deleted successfully',
    });
});

module.exports = router;