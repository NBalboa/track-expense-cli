#!/usr/bin/env node

import { Command } from "commander"
import { Expense } from "./expense/expense"

const program = new Command()
const expense = new Expense();

const main = () => {


  program
    .command('add')
    .description("Add a new expense")
    .option("--description <description>", "Expense description")
    .option("--amount <amount>", "Expenses amount")
    .action((options: { description?: string, amount?: string }) => {
      if (!options.amount && !options.description) {
        console.error("Amount and Description is required")
        return;
      }

      const amount = Number(options.amount)

      if (isNaN(Number(amount))) {
        console.error("Amount must be a number.")
        return;
      }

      if (!(amount > 0)) {
        console.error("Amount value atleast 1")
        return;
      }

      expense.add({ description: options.description, amount })
    })

  program
    .command('update')
    .description("Update a new expense by ID")
    .option("--id <id>", "Expense ID")
    .option("--description <description>", "Expense description")
    .option("--amount <amount>", "Expense amount")
    .action((options: { id?: string, amount?: string, description?: string }) => {
      if (!options.amount && !options.description) {
        console.error("Provide details --amount <amount> or --description <description>");
        return;
      }

      if (!options.id) {
        console.error("Provide an ID")
        return;
      }

      const amount = Number(options.amount)

      if (options.amount && isNaN(amount)) {
        console.error("Amount must be a number")
        return;
      }

      if (isNaN(Number(options.id))) {
        console.error("ID must be a number")
        return;
      }

      if (!(amount > 0)) {
        console.error("Amount value atleast 1")
        return;
      }

      expense.update({ id: Number(options.id), amount: options.amount ? amount : undefined, description: options.description })

    })

  program
    .command('delete')
    .description("Delete Expense")
    .option('--id <id>', "Expense ID")
    .action((options: { id: string }) => {
      if (!options.id) {
        console.error("Expense ID is required.")
        return;
      }

      if (isNaN(Number(options.id))) {
        console.error("Expense ID must be number")
      }

      expense.delete(Number(options.id))
    })


  program
    .command("list")
    .description("List of expenses")
    .action(() => {
      expense.list()
    })

  program
    .command("summary")
    .description("Summary of Expenses")
    .option("--month <month>", "Track Expense by month in the current year")
    .action((options: { month?: string }) => {
      if (Number(options.month) <= 0 || Number(options.month) >= 12) {
        console.log("Invalid month")
        return;
      }

      if (options.month && !isNaN(Number(options.month))) {
        expense.summary(Number(options.month))
      }
      else {
        expense.summary()
      }
    })

  program.parse()
}

main()
