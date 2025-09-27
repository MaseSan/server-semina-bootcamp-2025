const mongoose = require('mongoose');
const { model, Schema } = mongoose;

let imageSchema = Schema(
  {
    name: {
      type: String,
      required: [true, 'Nama gambar harus diisi'],
    },
  },
  { timestamps: true }
);

module.exports = model('Image', imageSchema);
