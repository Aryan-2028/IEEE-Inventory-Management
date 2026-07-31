const db = require("../config/database");

// Get all items
const getAllItems = (req, res) => {

    const sql = "SELECT * FROM items";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.status(200).json({
            success: true,
            count: result.length,
            data: result
        });

    });

};
// Get Single Item
const getItemById = (req, res) => {

    const { id } = req.params;

    const sql = "SELECT * FROM items WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        res.status(200).json({
            success: true,
            data: result[0]
        });

    });

};

module.exports = {
    getAllItems,
    getItemById
};
