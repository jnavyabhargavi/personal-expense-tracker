import { Request, Response } from "express";
import { Transaction } from "../models/Transactions";

export const getTransactions = async (req: Request, res: Response) => {
  try {
    const data = await Transaction.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
};

export const addTransaction = async (req: Request, res: Response) => {
  try {
    const newTransaction = new Transaction(req.body);
    await newTransaction.save();
    res.status(201).json({ 
      message: "Transaction added",
      transaction: newTransaction
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add transaction' });
  }
};
