import { Expense } from "expense/types"

export type Database = {
  expenses: Expense[],
  counter?: number
}