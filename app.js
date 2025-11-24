#!/usr/bin/env node
import { program } from "commander"
import ExpenseTracker from "./expense.js"
let command = process.argv[2]
let argument = process.argv.slice(3)
import fs from "fs";



program.command('add')
	.option('--description <text>')
	.option('--amount <number>')
	.action((options) => {
		if ( options.amount == null || options.description == null ) {
			return console.log(`Description or Amount must be string and int`)
		}
		ExpenseTracker.add(options.description, parseInt(options.amount), (err, data) => {
			if ( err ) return console.log(err);
			console.log(`Expense added successfully (ID: ${data.id})`)
		})
	})

program.command("list")
	.action(() => {
		ExpenseTracker.findAll((err, data) => {
			if ( err ) console.log(err);
			console.log(`ID 	Date 		Description 	Amount`)
			for ( let d of data ) {
				d.date = d.date.slice(0, 10)
				console.log(`${d.id} 	${d.date} 	${d.description} 		$${d.amount}`);
			}
		});
	})

program.command("update")
	.option('--id <number>')
	.option('--description <text>')
	.option('--amount <number>')
	.action((options) => {
		if ( options.description !== null && options.amount == null ) {
			ExpenseTracker.updateDescription(options.id, options.description)
		} else if ( options.amount !== null && options.description == null ) {
			ExpenseTracker.updateAmount(options.id, parseInt(options.amount));
		} else {
			return console.log(`Description or Amount must be string and int`)
		}
	})

program.command("delete")
	.option('--id <number>')
	.action((options) => {
		ExpenseTracker.delete(parseInt(options.id))
	})

program.command("summary")
	.option('--month <number>')
	.action((options) => {
		if ( options.month !== undefined ) {
			return ExpenseTracker.summaryByMonth(parseInt(options.month));
		}

		return ExpenseTracker.summary();
	});

program.command("convert")
	.option('--csv')
	.action(() => {
		ExpenseTracker.convertToCsv()
	});

program.parse();


