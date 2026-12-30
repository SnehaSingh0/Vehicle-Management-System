// STEP 1: ACCESS HTML ELEMENTS

const vehicleForm = document.getElementById("vehicleForm");

const vehicleTableBody = document.getElementById("vehicleTableBody");

const searchButton = document.getElementById("searchButton");

const loadVehiclesButton = document.getElementById("loadVehicles");

const updateForm = document.getElementById("updateForm");

const deleteSelectedButton = document.getElementById("deleteSelected");

const message = document.getElementById("message");


// STEP 2: FUNCTION TO DISPLAY MESSAGES

function showMessage(text) {

    message.textContent = text;

}


// STEP 3: FUNCTION TO DISPLAY VEHICLES

function displayVehicles(vehicles) {

    // Clear existing table data

    vehicleTableBody.innerHTML = "";


    // Loop through every vehicle

    vehicles.forEach(function(vehicle) {

        // Create a new table row

        const row = document.createElement("tr");


        // Create checkbox cell

        const checkboxCell = document.createElement("td");

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.value = vehicle.id;

        checkbox.className = "vehicleCheckbox";

        checkboxCell.appendChild(checkbox);


        // Create vehicle information cells

        const idCell = document.createElement("td");

        idCell.textContent = vehicle.id;


        const brandCell = document.createElement("td");

        brandCell.textContent = vehicle.brand;


        const modelCell = document.createElement("td");

        modelCell.textContent = vehicle.model;


        const yearCell = document.createElement("td");

        yearCell.textContent = vehicle.year;


        // Create delete button

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";


        deleteButton.addEventListener("click", function() {

            deleteVehicle(vehicle.id);

        });


        actionCell.appendChild(deleteButton);


        // Add all cells to the row

        row.appendChild(checkboxCell);

        row.appendChild(idCell);

        row.appendChild(brandCell);

        row.appendChild(modelCell);

        row.appendChild(yearCell);

        row.appendChild(actionCell);


        // Add row to the table

        vehicleTableBody.appendChild(row);

    });

}


// STEP 4: LOAD ALL VEHICLES

async function loadVehicles() {

    try {

        const response = await fetch("http://localhost:5000/api/vehicles");

        const vehicles = await response.json();

        if (!response.ok) {

            throw new Error("Unable to load vehicles");

        }

        displayVehicles(vehicles);

    }

    catch (error) {

        showMessage(error.message);

    }

}


// STEP 5: ADD NEW VEHICLE

vehicleForm.addEventListener("submit", async function(event) {

    event.preventDefault();


    const vehicle = {

        brand: document.getElementById("brand").value,

        model: document.getElementById("model").value,

        year: Number(document.getElementById("year").value)

    };


    try {

        const response = await fetch("http://localhost:5000/api/vehicles", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(vehicle)

        });


        const result = await response.json();

        if (!response.ok) {

            throw new Error(result.message || "Unable to add vehicle");

        }

        showMessage("Vehicle added successfully!");

        vehicleForm.reset();

        loadVehicles();

    }

    catch (error) {

        showMessage(error.message);

    }

});


// STEP 6: SEARCH VEHICLE BY ID

searchButton.addEventListener("click", async function() {

    const id = document.getElementById("searchId").value;

    if (!id) {

        showMessage("Please enter a vehicle ID");

        return;

    }


    try {

        const response = await fetch(`http://localhost:5000/api/vehicles/${id}`);

        const vehicle = await response.json();

        if (!response.ok) {

            throw new Error(vehicle.message || "Vehicle not found");

        }

        displayVehicles([vehicle]);

        showMessage("Vehicle found successfully!");

    }

    catch (error) {

        showMessage(error.message);

    }

});


// STEP 7: UPDATE VEHICLE

updateForm.addEventListener("submit", async function(event) {

    event.preventDefault();


    const id = document.getElementById("updateId").value;


    const vehicle = {

        brand: document.getElementById("updateBrand").value,

        model: document.getElementById("updateModel").value,

        year: Number(document.getElementById("updateYear").value)

    };


    try {

        const response = await fetch(`http://localhost:5000/api/vehicles/${id}`, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(vehicle)

        });


        const result = await response.json();

        if (!response.ok) {

            throw new Error(result.message || "Unable to update vehicle");

        }

        showMessage("Vehicle updated successfully!");

        updateForm.reset();

        loadVehicles();

    }

    catch (error) {

        showMessage(error.message);

    }

});


// STEP 8: DELETE ONE VEHICLE

async function deleteVehicle(id) {

    try {

        const response = await fetch(`http://localhost:5000/api/vehicles/${id}`, {

            method: "DELETE"

        });


        const result = await response.json();

        if (!response.ok) {

            throw new Error(result.message || "Unable to delete vehicle");

        }

        showMessage("Vehicle deleted successfully!");

        loadVehicles();

    }

    catch (error) {

        showMessage(error.message);

    }

}


// STEP 9: DELETE MULTIPLE VEHICLES

deleteSelectedButton.addEventListener("click", async function() {

    const checkboxes = document.querySelectorAll(".vehicleCheckbox:checked");


    const ids = Array.from(checkboxes).map(function(checkbox) {

        return Number(checkbox.value);

    });


    if (ids.length === 0) {

        showMessage("Please select at least one vehicle");

        return;

    }


    try {

        const response = await fetch("http://localhost:5000/api/vehicles", {

            method: "DELETE",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({ ids: ids })

        });


        const result = await response.json();

        if (!response.ok) {

            throw new Error(result.message || "Unable to delete vehicles");

        }

        showMessage("Selected vehicles deleted successfully!");

        loadVehicles();

    }

    catch (error) {

        showMessage(error.message);

    }

});


// STEP 10: REFRESH VEHICLE LIST

loadVehiclesButton.addEventListener("click", loadVehicles);


// STEP 11: LOAD VEHICLES WHEN PAGE OPENS

loadVehicles();
