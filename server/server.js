const express = require('express');// importing express,const creates a variable that cannot be reassigned,expressname of our variable,express tells us the package we want to import.
const fs=require('fs'); //fs is an inbuild node.js module that allows our server to read and write files,we need it to access vehicles.json
const path = require('path');//path is an inbuild node.js module that allows our server to work with file and directory paths, we need it to access vehicles.json
const app = express();//callling express function,it also creates an express application instance and stores it in app
const PORT = 5000;

//middleware:a function that executes during the request-response process.
app.use(express.json());//express.json() is a built-in middleware function that reads incoming json request bodies and makes parsed data available through body.


// Serve frontend files (HTML, CSS and JavaScript)
app.use(express.static(path.join(__dirname, 'public')));

//location of our vehicle datafile
const DATA_FILE = path.join(__dirname, 'vehicles.json');//__dirname=absolute directory path of the current javascrpit file.,path.join() method joins all given path segments together using the platform-specific separator as a delimiter, then normalizes the resulting path.

// Function to read vehicle data
function readVehicles() {
    if (!fs.existsSync(DATA_FILE)) {//Check whether the file does NOT exist.If the file does not exist, execute the code inside the if block.
        fs.writeFileSync(DATA_FILE, '[]');//A synchronous operation blocks further execution in that JavaScript thread until the operation finishes.
    }

    const data = fs.readFileSync(DATA_FILE, 'utf8');//utf8=It tells Node.js how to interpret the bytes in the file as text.

    if (!data.trim()) {// trim method for removing whitespace from ending and begining
        return [];
    }

    return JSON.parse(data);// Reads plain text like '[{"brand": "Tata"}]' and turns it into real data like [{ brand: "Tata" }].

}


// Function to save vehicle data
function writeVehicles(vehicles) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(vehicles, null, 2));// json.stringify=It converts a JavaScript object or array into JSON-formatted text.eg:const vehicle = { id: 1,brand: "Tata"};JSON.stringify(vehicle);
//arguments:1 Vehicle-data to be converted into JSON format, 2 null- specifies that no custom replacer function is used, 3 2- specifies the number of spaces to use for indentation in the resulting JSON string.
}



// API 1: GET all vehicles
app.get('/api/vehicles', (req, res) => {//.get():An Express method that creates a route for HTTP GET requests.
    try {
        const vehicles = readVehicles();

        res.status(200).json(vehicles);
    } catch (error) {
        res.status(500).json({ message: 'Error reading vehicles' });
    }
});


// API 2: GET one vehicle by ID
app.get('/api/vehicles/:id', (req, res) => {// :id is route parameter it allows us to receive a value through the url
    try {
        const id = Number(req.params.id);//req.params.id Extracts the ID from the URL.we use Number() to convert the string value to a number

        if (!Number.isInteger(id) || id <= 0) {//to check whether the value is an integer.
            return res.status(400).json({ message: 'Invalid vehicle ID' });
        }

        const vehicles = readVehicles();

        const vehicle = vehicles.find(v => v.id === id);

        if (!vehicle) {
            return res.status(404).json({ message: 'Vehicle not found' });// return stops further execution
        }

        res.status(200).json(vehicle);

    } catch (error) {
        res.status(500).json({ message: 'Error finding vehicle' });
    }
});


// API 3: POST - Add a new vehicle
app.post('/api/vehicles', (req, res) => {
    try {
        const { brand, model, year } = req.body;

        if (!brand || !model || !year) {
            return res.status(400).json({
                message: 'Brand, model and year are required'
            });
        }

        const vehicles = readVehicles();

        const newId = vehicles.length > 0
            ? Math.max(...vehicles.map(v => v.id)) + 1//map creates a new array containing the IDs of all vehicles, Math.max(...array) finds the highest ID in that array, and + 1 increments it by 1 to generate a new unique ID for the new vehicle.
            : 1;

        const newVehicle = {
            id: newId,
            brand,
            model,
            year: Number(year)
        };

        vehicles.push(newVehicle);

        writeVehicles(vehicles);

        res.status(201).json({
            message: 'Vehicle added successfully',
            vehicle: newVehicle
        });

    } catch (error) {
        res.status(500).json({ message: 'Error adding vehicle' });
    }
});


// API 4: PUT - Update a vehicle
app.put('/api/vehicles/:id', (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'Invalid vehicle ID' });
        }

        const vehicles = readVehicles();

        const index = vehicles.findIndex(v => v.id === id);

        if (index === -1) {
            return res.status(404).json({ message: 'Vehicle not found' });
        }

        const { brand, model, year } = req.body;

        if (!brand || !model || !year) {
            return res.status(400).json({
                message: 'Brand, model and year are required'
            });
        }

        vehicles[index] = {
            id,
            brand,
            model,
            year: Number(year)
        };

        writeVehicles(vehicles);

        res.status(200).json({
            message: 'Vehicle updated successfully',
            vehicle: vehicles[index]
        });

    } catch (error) {
        res.status(500).json({ message: 'Error updating vehicle' });
    }
});


// API 5: DELETE one vehicle by ID
app.delete('/api/vehicles/:id', (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'Invalid vehicle ID' });
        }

        const vehicles = readVehicles();

        const vehicleExists = vehicles.some(v => v.id === id);

        if (!vehicleExists) {
            return res.status(404).json({ message: 'Vehicle not found' });
        }

        const updatedVehicles = vehicles.filter(v => v.id !== id);

        writeVehicles(updatedVehicles);

        res.status(200).json({
            message: 'Vehicle deleted successfully'
        });

    } catch (error) {
        res.status(500).json({ message: 'Error deleting vehicle' });
    }
});


// API 6: DELETE multiple vehicles
app.delete('/api/vehicles', (req, res) => {
    try {
        const { ids } = req.body;

        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({
                message: 'Please provide an array of vehicle IDs'
            });
        }

        if (!ids.every(id => Number.isInteger(id) && id > 0)) {
            return res.status(400).json({
                message: 'All IDs must be positive integers'
            });
        }

        const vehicles = readVehicles();

        const updatedVehicles = vehicles.filter(
            vehicle => !ids.includes(vehicle.id)
        );

        const deletedCount = vehicles.length - updatedVehicles.length;

        writeVehicles(updatedVehicles);

        res.status(200).json({
            message: 'Multiple vehicle deletion completed',
            deletedCount
        });

    } catch (error) {
        res.status(500).json({ message: 'Error deleting vehicles' });
    }
});


// Start the server
app.listen(PORT, () => {// here we passed two arguments which is port and callback function
    console.log(`Server is running on port ${PORT}`);// console.log prints message,callback function
});


