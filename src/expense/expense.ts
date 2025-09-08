import { Database } from "../db/database";
import { Expense as EXPENSE_TYPE } from "./types"
import { formattedDate } from "../utlis/formatDate"

export class Expense {

  #database = new Database()
  constructor() {


  }

  async add({ amount, description }: { description: string, amount: number }) {

    try {

      const expenses = await this.getExpenses();
      const counter = await this.getCurrentCounter();
      const newCounter = counter + 1;
      const expense: EXPENSE_TYPE = {
        amount,
        description,
        date: new Date(),
        id: newCounter
      }
      expenses.push(expense)

      await this.#database.writeDb({ expenses, counter: newCounter })
      console.log(`Expense added successfully: (ID: ${expense.id})`)
    } catch (err) {
      console.error("Error: ", err)
    }
  }

  async update({ amount, description, id }: { id: number, amount?: number, description?: string }) {

    try {

      const expenses = await this.getExpenses();
      const counter = await this.getCurrentCounter();

      const isExist = this.isExpenseExist({ expenses, id })

      if (!isExist) {
        console.error(`Expense with ID: ${id} doesn't exist`)
        return;
      }

      const newExpenses: EXPENSE_TYPE[] = expenses.map((expense) => {
        if (expense.id === id) {
          return {
            ...expense,
            amount: amount ? Number(amount) : expense.amount,
            description: description ? description : expense.description
          }
        }

        return expense
      })

      await this.#database.writeDb({ expenses: newExpenses, counter: counter })
      console.log(`Updated successfully ID: ${id}`)

    } catch (err) {
      console.error("Error: ", err)
    }
  }

  async delete(id: number) {
    try {

      const expenses = await this.getExpenses();
      const counter = await this.getCurrentCounter();

      const isExist = this.isExpenseExist({ expenses, id })

      if (!isExist) {
        console.error(`Expense with ID: ${id} doesn't exist`)
        return;
      }

      const newExpenses = expenses.filter((expense) => {
        if (expense.id !== id) {
          return expense
        }
      })


      await this.#database.writeDb({ expenses: newExpenses, counter: counter })
      console.log(`Deleted successfully ID: ${id}`)

    } catch (err) {
      console.error("Error: ", err)
    }
  }

  async list() {

    try {
      const expenses = await this.getExpenses();

      console.log("# ID | DATE | Description | Amount")

      expenses.forEach((expense) => {
        console.log(`# ${expense.id} | ${formattedDate(expense.date)} | ${expense.description} | $${expense.amount}`)
      })

    } catch (err) {
      console.error("Error: ", err)
    }
  }

  async summary(month?: number) {
    try {
      const expenses = await this.getExpenses();
      const currentYear = formattedDate(new Date()).split('-')[0] // year


      const filteredExpenses = month ? expenses.filter((expense) => {
        const date = formattedDate(expense.date).split('-');
        const expenseYear = date[0];
        const expenseMonth = date[1]
        if (month === Number(expenseMonth) && Number(currentYear) === Number(expenseYear)) {
          return expense
        }
      }) : undefined

      const calculateExpenses = month ? filteredExpenses : expenses

      let total = 0;

      for (const expense of calculateExpenses) {

        total += expense.amount
      }

      console.log(`Total expenses: $${total}`)

    } catch (err) {
      console.error("Error: ", err);
    }
  }

  private isExpenseExist({ expenses, id }: { expenses: EXPENSE_TYPE[], id: number }) {
    const isExist = expenses.some((expense) => expense.id === id)
    return isExist
  }

  private async getExpenses(): Promise<EXPENSE_TYPE[]> {
    try {
      const data = await this.#database.readDb()

      return data.expenses
    } catch (err) {
      console.error("Error ", err)
    }
  }

  private async getCurrentCounter(): Promise<number> {
    const data = await this.#database.readDb()

    return data.counter
  }
}