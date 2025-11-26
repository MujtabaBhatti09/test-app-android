import pool from "../config/db";

export async function getFoodItems(req, res) {
    // Sample data - in a real application, this might come from a database
    console.log("Fetching food items");
    const query = "SELECT * FROM menu_items";
    const data = await pool.query(query);
    return res.json({
        status: 200, data: data.rows[0], message: "Fetched food items successfully"

    })
}

export async function addFoodItem(req, res) {
    const newFoodItem = req.body;
    // In a real application, you would save the new food item to a database
    res.status(201).json({ message: "Food item added", foodItem: newFoodItem });
}

export async function updateFoodItem(req, res) {
    const foodItemId = req.params.id;
    const updatedFoodItem = req.body;
    // In a real application, you would update the food item in the database
    res.json({ message: "Food item updated", foodItemId, updatedFoodItem });
}

export async function deleteFoodItem(req, res) {
    const foodItemId = req.params.id;
    // In a real application, you would delete the food item from the database
    res.json({ message: "Food item deleted", foodItemId });
}