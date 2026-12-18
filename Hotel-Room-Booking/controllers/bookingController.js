const Booking = require('../models/Booking');
const Room = require('../models/Room');

const createBooking = async (req, res) => {
    try {
        const {
            customerId,
            roomId,
            checkInDate,
            checkOutDate,
            numberOfGuests
        } = req.body;

        if (!customerId || !roomId || !checkInDate || !checkOutDate || !numberOfGuests) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const start = new Date(checkInDate);
        const end = new Date(checkOutDate);

        if (isNaN(start) || isNaN(end) || end <= start || start < new Date(new Date().setHours(0, 0, 0, 0))) {
            return res.status(400).json({ message: 'Invalid booking dates' });
        }

        const room = await Room.findById(roomId);

        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }

        if (room.status !== 'Available') {
            return res.status(400).json({ message: 'Room is under maintenance' });
        }

        if (numberOfGuests < 1 || numberOfGuests > room.capacity) {
            return res.status(400).json({ message: 'Invalid number of guests' });
        }

        const conflict = await Booking.findOne({
            roomId,
            bookingStatus: 'Confirmed',
            checkInDate: { $lt: end },
            checkOutDate: { $gt: start }
        });

        if (conflict) {
            return res.status(400).json({ message: 'Room is already booked for these dates' });
        }

        const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        const totalAmount = nights * room.pricePerNight;

        const booking = await Booking.create({
            customerId,
            roomId,
            checkInDate: start,
            checkOutDate: end,
            numberOfGuests,
            totalAmount
        });

        res.status(201).json({
            success: true,
            message: 'Booking created successfully',
            data: booking
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('customerId')
            .populate('roomId');

        res.status(200).json({
            success: true,
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('customerId')
            .populate('roomId');

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        res.status(200).json({ success: true, data: booking });
    } catch (error) {
        res.status(400).json({ message: 'Invalid booking ID' });
    }
};

const getCustomerBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            customerId: req.params.customerId
        }).populate('roomId');

        res.status(200).json({
            success: true,
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(400).json({ message: 'Invalid customer ID' });
    }
};

const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        if (booking.bookingStatus === 'Cancelled') {
            return res.status(400).json({ message: 'Booking is already cancelled' });
        }

        booking.bookingStatus = 'Cancelled';
        await booking.save();

        res.status(200).json({
            success: true,
            message: 'Booking cancelled successfully',
            data: booking
        });
    } catch (error) {
        res.status(400).json({ message: 'Invalid booking ID' });
    }
};

module.exports = {
    createBooking,
    getBookings,
    getBookingById,
    getCustomerBookings,
    cancelBooking
};