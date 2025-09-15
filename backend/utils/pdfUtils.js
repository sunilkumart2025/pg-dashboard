const PDFDocument = require('pdfkit');
const getStream = require('get-stream');

const generatePDF = async (data, type) => {
  const doc = new PDFDocument();
  let buffers = [];

  doc.on('data', buffers.push.bind(buffers));
  doc.on('end', () => {});

  doc.fontSize(18).text(`${type.toUpperCase()} Report`, { align: 'center' });
  doc.moveDown();

  if (type === 'bills') {
    data.forEach((bill) => {
      doc.fontSize(12).text(`User: ${bill.user.name} (${bill.user.email})`);
      doc.text(`Month: ${bill.month}`);
      doc.text(`Rent: ₹${bill.rent}`);
      doc.text(`Electricity: ₹${bill.electricity}`);
      doc.text(`Water: ₹${bill.water}`);
      doc.text(`Maintenance: ₹${bill.maintenance}`);
      doc.text(`Fines: ₹${bill.fines}`);
      doc.text(`Total: ₹${bill.total}`);
      doc.text(`Status: ${bill.status}`);
      doc.moveDown();
    });
  }

  doc.end();

  const pdfBuffer = await getStream.buffer(doc);
  return pdfBuffer;
};

module.exports = { generatePDF };
