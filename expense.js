import fs from "fs"
import { csvFormat } from 'd3-dsv';

class ExpenseTracker {
	constructor(id, date, description, amount, category) {
		this.id = id;
		this.date = new Date()
		this.description = description;
		this.category = category
		this.amount = amount;
	}

	static findAll(cb) {
		fs.readFile('./expense.json', 'utf-8', (err, data) => {
			if ( err ) console.log(err);
			cb(err, JSON.parse(data))
		})
	}

	static add(description, amount, cb) {
		this.findAll((err, data) => {
			if ( err ) console.log(err);

			let newId = data.length > 0 ? Math.max(...data.map(t => t.id)) + 1 : 1;
			let newDate = new Date()
			let newData = new ExpenseTracker(newId, newDate, description, amount);

			data.push(newData)

			fs.writeFile('./expense.json', JSON.stringify(data, null, 2), (err, data) => {
				if ( err ) console.log(err);
				cb(err, newData)
			})
		})
	}

	static updateDescription(id, description) {
		this.findAll((err, data) => {
			if ( err ) console.log(err);
			fs.readFile('./expense.json', 'utf-8', (err, data) => {
				const newData = JSON.parse(data).filter(d => d.id == id);

				for ( let d of newData ) {
					d.description = description
				}

				fs.writeFile('./expense.json', JSON.stringify(newData, null, 2), (err, data) => {
					if ( err ) return console.log(err);
					return console.log(`Update description sucess`)
				})
			})
			
		})
	}

	static updateAmount(id, amount) {
		this.findAll((err, data) => {
			if ( err ) console.log(err);
			fs.readFile('./expense.json', 'utf-8', (err, data) => {
				const newData = JSON.parse(data).filter(d => d.id == id);

				for ( let d of newData ) {
					d.amount = amount
				}

				fs.writeFile('./expense.json', JSON.stringify(newData, null, 2), (err, data) => {
					if ( err ) return console.log(err);
					return console.log(`Update amount sucess`)
				})
			})
		})
	}

	static delete(id) {
		this.findAll((err, data) => {
			if ( err ) return console.log(err);
			fs.readFile('./expense.json', 'utf-8', (err, data) => {
				if ( err ) return console.log(err)
				const newData = JSON.parse(data).filter(d => d.id !== id);

				fs.writeFile('./expense.json', JSON.stringify(newData, null, 2), (err, data) => {
					if ( err ) return console.log(err);
					return console.log('Delete sucess')
				})
			})
		})
	}

	static summary() {
		this.findAll((err, data) => {
			if ( err ) return console.log(err);

			let amount = 0;

			for ( let d of data ) {
				amount += d.amount
			}

			return console.log(`Total Expense : $${amount}`)
		});
	}

	static summaryByMonth(arg) {
		this.findAll((err, data) => {
			if ( err ) return console.log(err);
			const months = [
				"January", 
				"February", 
				"March", 
				"April", 
				"May", 
				"June", 
				"July", 
				"August", 
				"September", 
				"October", 
				"November", 
				"December"
			];
			fs.readFile('./expense.json', 'utf-8', (err, data) => {
				const newData = JSON.parse(data).filter(d => parseInt(d.date.slice(5, 7)) == arg)
				let summary = 0;

				for ( let d of newData ) {
					summary += d.amount
				}

				return console.log(`Total Expense for ${months[arg - 1]}: ${summary}`);
			})
		})
	}


	static convertToCsv() {
		this.findAll((err, data) => {
			if ( err ) return console.log(err);
			
			const csv = csvFormat(data)

			fs.writeFile('./expense.csv', csv, 'utf-8', ( err ) => {
			 if ( err ) return console.log(err);
			 return console.log('Convert Sucess')
			})   
		})
	}
}

export default ExpenseTracker; 