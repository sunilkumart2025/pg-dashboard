const XLSX = require('xlsx');

const generateExcel = (data, type) => {
  let worksheetData = [];

  if (type === 'expenses') {
    worksheetData = [
      ['Title', 'Amount', 'Category', 'Description', 'Date', 'Recorded By'],
      ...data.map(expense => [
        expense.title,
        expense.amount,
        expense.category,
        expense.description,
        expense.date.toISOString().split('T')[0],
        expense.recordedBy.name,
      ]),
    ];
  }

  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, type);

  const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
  return buffer;
};

module.exports = { generateExcel };
