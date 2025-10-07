const Address = require('../models/Adress');

exports.createAddress = async (req, res) => {
  try {
    const { street, city, state, zip, country } = req.body;

    if (!street || !city || !state || !zip || !country) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const address = new Address({
      userId: req.user.id,   
      street,
      city,
      state,
      zip,
      country,
    });

    await address.save();
    res.status(201).json({ message: 'Address added successfully', address });
  } catch (err) {
    console.error('Error adding address:', err);
    res.status(500).json({ message: 'Server error: ' + err.message });
  }
};

exports.getAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({ userId: req.user.id });
    res.json(addresses);
  } catch (err) {
    console.error('Error fetching addresses:', err);
    res.status(500).json({ message: 'Server error: ' + err.message });
  }
};
